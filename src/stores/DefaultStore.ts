import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDefaultStore = defineStore('default', {
    state: () => {
        const count = ref(10)
        return { count }
    }
})