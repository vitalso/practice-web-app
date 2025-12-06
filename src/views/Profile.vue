<template>
	<div class="container mx-auto max-w-7xl">
		<h3 class="scroll-m-20 text-2xl font-semibold tracking-tight">Welcome, {{ userSessionStore.session.email }}</h3>

		<div class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
			<Booking
				v-for="booking in bookingStore.bookings"
				:key="booking.id"
				:booking="booking"
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted } from "vue"

import { useUserSessionStore } from '../stores/UserSessionStore'
const userSessionStore = useUserSessionStore()

import { useBookingStore } from "@/stores/BookingStore"
const bookingStore = useBookingStore()
import Booking from "../components/Booking.vue"

onMounted(async () => {
	await bookingStore.fetchBookings(userSessionStore.session)
})
</script>