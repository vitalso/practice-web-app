import { defineStore } from "pinia"
import { supabase } from '../lib/supabaseClient'
//import type { User } from '@supabase/supabase-js'

// User
interface User {
    id: string,
    email: string,
}

// Define the Booking interface
interface Booking {
    id: string,
    user_id: string,
    parking_id: string,
    start_time: string,
    end_time: string,
    status: 'active' | 'cancelled' | 'completed',
    created_at?: string
}

// New booking
interface NewBooking {
    parking_id: number,
    start_time: string,
    end_time: string,
    status?: 'active' | 'cancelled' | 'completed'
}

export const useBookingStore = defineStore('booking', {
    state: () => {
        return {
            bookings: [] as Booking[],
        }
    },

    actions: {
        async fetchBookings(user: User) {
            try {
                const { data, error } = await supabase.from('bookings').select('* , parkings(name, address, city, price_per_hour)').eq('user_id', user.id)
                if (error) throw error
                this.bookings = data || []
                console.log('Fetched bookings:', this.bookings)
            } catch (error) {
                console.error('Error fetching bookings:', error)
            }
            /*try {
                const { data, error } = await supabase
                    .from('bookings')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })

                if (error) throw error
                if (data) {
                    this.bookings = data
                }
            } catch (error) {
                console.error('Error fetching bookings:', error)
            }*/
        },

        async newBooking(user: User, booking: NewBooking) {
            try {
                const { data, error } = await supabase.from('bookings').insert([
                    {
                        user_id: user.id,
                        parking_id: booking.parking_id,
                        start_time: booking.start_time,
                        end_time: booking.end_time,
                        status: booking.status || 'active'
                    }
                ]).select()
                if (error) throw error
                if (data && data.length) {
                    this.bookings.unshift(data[0])

                    // Update available slots in the parking
                    try {
                        const { data: parkingData, error: parkingError } = await supabase.from('parkings').select('available_slots').eq('id', booking.parking_id).single()
                        if (parkingError) throw parkingError
                        const availableSlots = parkingData?.available_slots ?? 0
                        if (availableSlots > 0) {
                            const { error: updateError } = await supabase.from('parkings').update({ available_slots: availableSlots - 1 }).eq('id', booking.parking_id)
                            if (updateError) throw updateError
                        }
                    } catch (parkingError) {
                        console.error('Error updating parking slots:', parkingError)
                    }
                }
            } catch (error) {
                console.error('Error creating booking:', error)
            }
        }
    },
})