import { defineStore } from "pinia"
import { supabase } from '../lib/supabaseClient'

// Remove the router initialization from the top level

export const useUserSessionStore = defineStore('userSession', {
    state: () => {
        return {
            session: null as any
        }
    },

    actions: {
        initAuthListener() {
            supabase.auth.onAuthStateChange((event, session) => {
                this.session = session?.user ?? null
                console.log('Auth event:', event, 'User session:', this.session)
            })
        },

        async login(email: string, password: string) {
            try {
                const { data, error } = await supabase.auth.signInWithPassword({email, password})
                if (error) throw error
                this.session = data.user
            } catch (error) {
                console.log('Error logging in:', error)
            }
        },

        async logout() {
            try {
                const { error } = await supabase.auth.signOut()
                if (error) throw error
                this.session = null
                console.log('User logged out successfully')
            } catch (error) {
                console.error('Error logging out:', error)
            }
        }
    }
})