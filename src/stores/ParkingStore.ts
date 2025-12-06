import { defineStore } from "pinia"
import { supabase } from '../lib/supabaseClient'

interface Parking {
    id: number,
    name: string,
    address: string,
    city: string,
    lat: number,
    lng: number,
    total_slots: number,
    available_slots: number,
    price_per_hour: number,
    working_hours: string,
    created_at: string,
}

export const useParkingStore = defineStore('parking', {
    state: () => {
        return {
            parkings: [] as Parking[],
            selectedParking: [] as Parking[] | null,
            filteredParkings: [] as Parking[] | null,
            filter: 'default' as string,
            filterCity: 'default' as string
        }
    },

    actions: {
        async fetchParkings() {
            try {
                const { data } = await supabase.from('parkings').select('*').order('created_at', { ascending: false })
                this.parkings = data
                this.filteredParkings = data
                //console.log('Fetched parkings:', this.parkings)
            } catch (error) {
                console.error('Error fetching parkings:', error)
            }
        },

        getParkingById(id: number) {
            return this.parkings.find(parking => parking.id === id)
        },

        setSelectedParking(id: number) {
            this.selectedParking = this.getParkingById(id)
        },

        applyFilter(filter: string) {
            this.filter = filter

            if (filter === 'available_slot') {
                this.filteredParkings = this.parkings.sort((a, b) => a.total_slots - b.total_slots)
              } else if (filter === 'price') {
                this.filteredParkings = [...this.parkings].sort((a, b) => a.price_per_hour - b.price_per_hour)
              } else {
                this.filteredParkings = this.parkings
              }
        },

        applyCityFilter(city: string) {
            this.filterCity = city

            if (city === 'default') {
                this.filteredParkings = this.parkings
            } else {
                this.filteredParkings = this.parkings.filter(parking => parking.city.toLowerCase() === city.toLowerCase())
            }
        }
    }
})