<template>
		<div class="container mx-auto max-w-7xl grid grid-cols-2 items-center gap-10">
				<!-- Cover -->
				<div class="bg-accent rounded-xl h-72"></div>
				
				<!-- Detail -->
				<div>
						<h3 class="text-xl font-semibold tracking-tight">{{ parkingStore.selectedParking.name }}</h3>
						<p class="text-foreground/40 mb-2">{{ parkingStore.selectedParking.city + ', ' + parkingStore.selectedParking.address }}</p>
						
						<!-- Available slots -->
						<Badge class="mb-2">{{ parkingStore.selectedParking.total_slots }}</Badge>

						<p class="flex gap-2 items-center mb-2">
								<Icon icon="mdi-light:clock" />
								{{ parkingStore.selectedParking.working_hours }}
						</p>

						<p><b class="font-medium text-lg text-accent-foreground">₴{{ parkingStore.selectedParking.price_per_hour }}</b><span class="text-xs text-gray-400">/hr</span></p>

						<!-- Popup for booking -->
						<Dialog>
							<DialogTrigger as-child>
								<Button size="lg" class="text-lg mt-4">Book a spot</Button>
							</DialogTrigger>
							<DialogContent class="sm:max-w-[425px]">
								<DialogHeader>
									<DialogTitle>Parking booking</DialogTitle>
									<DialogDescription>
										Select the date for your parking reservation.
									</DialogDescription>
								</DialogHeader>

								<div>
									<Label for="date" class="mb-1">Date</Label>
									<Popover>
										<PopoverTrigger as-child id="date">
											<Button
												variant="outline"
												:class=" 'value' ? 'w-full justify-start text-left font-normal' : 'text-muted-foreground'"
											>
												<CalendarIcon class="mr-2 h-4 w-4" />
												{{ dateValue ? df.format(dateValue.toDate(getLocalTimeZone())) : "Pick a date" }}
											</Button>
										</PopoverTrigger>
										<PopoverContent class="w-auto p-0">
											<Calendar v-model="dateValue" @update:model-value="handleDate" initial-focus />
										</PopoverContent>
									</Popover>
								</div>

								<div class="grid grid-cols-2 gap-3">
									<div>
										<Label for="timeFrom" class="mb-1">From</Label>
										<Input
											type="time"
											id="timeFrom"
											step="1"
											defaultValue="01:30:00"
											v-model="timeFrom"
											class="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
										/>
									</div>
									
									<div>
										<Label for="timeTo" class="mb-1">To</Label>
										<Input
											type="time"
											id="timeTo"
											step="1"
											defaultValue="02:30:00"
											v-model="timeTo"
											class="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
										/>
									</div>
								</div>

								<DialogFooter>
									<DialogClose as-child>
										<Button type="button" variant="outline">Cancel</Button>
									</DialogClose>

									<Sheet>
										<SheetTrigger as-child>
											<Button
												type="submit"
												@click="confirmBooking()"
											>
												Confirm
											</Button>
										</SheetTrigger>
										<SheetContent>
											<SheetHeader>
												<SheetTitle>Booking details</SheetTitle>
												<SheetDescription>
													Check the details of your booking. Click book when you're done.
												</SheetDescription>
											</SheetHeader>
											<div class="px-4">
												<p>Parking: {{ parkingStore.selectedParking.name }} </p>
												<p>Address: {{ parkingStore.selectedParking.city + ' ' + parkingStore.selectedParking.address }}</p>
												<p>Date: {{ df.format(dateValue.toDate(getLocalTimeZone())) }}</p>
												<p>Time: {{ timeFrom }} - {{ timeTo }}</p>
												<p>Total price: ₴{{ totalPrice }}</p>
											</div>
											<SheetFooter>
												<SheetClose as-child>
													<Button
														type="button"
														@click="createBooking()"
													>
														Confirm booking
													</Button>
												</SheetClose>
											</SheetFooter>
										</SheetContent>
									</Sheet>

								</DialogFooter>
							</DialogContent>
						</Dialog>
				</div>
		</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import type { DateValue } from "@internationalized/date"
import {
  DateFormatter,
  getLocalTimeZone,
} from "@internationalized/date"
import { CalendarIcon } from "lucide-vue-next"

import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const df = new DateFormatter("en-US", {
  dateStyle: "long",
})

const dateValue = ref<DateValue>()
const timeFrom = ref('01:30:00')
const timeTo = ref('02:30:00')
const totalPrice = ref(0)

import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog'

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
	SheetFooter,
  SheetTitle,
  SheetTrigger,
	SheetClose,
} from '@/components/ui/sheet'

import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Icon } from "@iconify/vue"

import { useRoute } from 'vue-router'

const route = useRoute()
const routeID = parseInt(route.params.id)

import { useParkingStore } from '@/stores/ParkingStore'
import { useUserSessionStore } from '@/stores/UserSessionStore'
import { useBookingStore } from '@/stores/BookingStore'

// Parking store
const parkingStore = useParkingStore()
parkingStore.setSelectedParking(routeID)

// User store
const userSessionStore = useUserSessionStore()

// Booking store
const bookingStore = useBookingStore()

// Handle date selection
const handleDate = (date: DateValue) => {
	dateValue.value = date
}

const confirmBooking = () => {
	/*if (!dateValue.value) {
		alert('Please select a date for your booking.');
		return;
	}*/

	const startDateTime = new Date(dateValue.value.toDate(getLocalTimeZone()).setHours(...timeFrom.value.split(':')));
	const endDateTime = new Date(dateValue.value.toDate(getLocalTimeZone()).setHours(...timeTo.value.split(':')));
	
	if (endDateTime <= startDateTime) {
		console.log('End time must be after start time.');
		return;
	}

	const durationInHours = (endDateTime - startDateTime) / (1000 * 60 * 60);
	totalPrice.value = durationInHours * parkingStore.selectedParking.price_per_hour;

	console.log('Time from:', timeFrom.value);
}

const createBooking = async () => {
	if (!userSessionStore.session) {
		alert('You must be logged in to create a booking.')
		return
	}

	await bookingStore.newBooking(userSessionStore.session, {
		parking_id: parkingStore.selectedParking.id,
		start_time: new Date(dateValue.value.toDate(getLocalTimeZone()).setHours(...timeFrom.value.split(':'))).toISOString(),
		end_time: new Date(dateValue.value.toDate(getLocalTimeZone()).setHours(...timeTo.value.split(':'))).toISOString(),
	})
	
	/*
	if (!dateValue.value) {
		alert('Please select a date for your booking.');
		return;
	}

	const startDateTime = new Date(dateValue.value.toDate(getLocalTimeZone()).setHours(...timeFrom.value.split(':')));
	const endDateTime = new Date(dateValue.value.toDate(getLocalTimeZone()).setHours(...timeTo.value.split(':')));
	
	if (endDateTime <= startDateTime) {
		alert('End time must be after start time.');
		return;
	}

	const bookingData = {
		user_id: userSessionStore.session.user.id,
		parking_id: parkingStore.selectedParking.id,
		start_time: startDateTime.toISOString(),
		end_time: endDateTime.toISOString(),
		total_price: totalPrice.value,
	};

	try {
		await bookingStore.createBooking(bookingData);
		alert('Booking created successfully!');
	} catch (error) {
		console.error('Error creating booking:', error);
		alert('Failed to create booking. Please try again later.');
	}*/



}
</script>