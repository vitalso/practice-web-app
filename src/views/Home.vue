<template>
	<section class="my-6">
		<div class="container mx-auto max-w-7xl">

			<div class="grid grid-cols-2 gap-6">

				<!-- Card and filter -->
				<div>
					<!-- Filter -->
					<div class="flex gap-6 items-center">
						<Combobox v-model="cityValue" by="cityValue" @update:model-value="handleCity" class="flex-1">
							<ComboboxAnchor>
								<div class="relative w-full items-center">
									<ComboboxInput
										:display-value="(val) => val?.label ?? ''"
										placeholder="Enter city..."
									/>
									<span class="absolute start-0 inset-y-0 flex items-center justify-center px-3">
										<Search class="size-4 text-muted-foreground" />
									</span>
								</div>
							</ComboboxAnchor>
							<ComboboxList>
								<ComboboxEmpty>
									No city found.
								</ComboboxEmpty>
								<ComboboxGroup>
									<ComboboxItem
										v-for="city in cities"
										:key="city.value"
										:value="city"
									>
										{{ city.label }}
										<ComboboxItemIndicator v-if="cityValue?.value === city.value">
											<Check class="ml-auto size-4" />
										</ComboboxItemIndicator>
									</ComboboxItem>
								</ComboboxGroup>
							</ComboboxList>
						</Combobox>

						<div class="flex gap-3 items-center">
							<Select v-model="filter" @update:model-value="handleFilter">
								<SelectTrigger>
									<SelectValue placeholder="Filters" />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										<SelectItem value="available_slot">Available slots</SelectItem>
										<SelectItem value="price">Price</SelectItem>
									</SelectGroup>
								</SelectContent>
							</Select>
						</div>
					</div>

					<!-- Current result -->
					<h4 class="my-6 text-2xl text-muted-foreground font-bold">11 results <span class="text-border">in Kyiv</span></h4>

					<!-- Parking cards -->
					<!-- <ScrollArea class="h-screen w-full"> -->
					<div class="flex flex-col gap-4">
						<ParkingCard
							v-for="parking in parkingStore.filteredParkings"
							:key="parking.id"
							:item="parking"
						>
						</ParkingCard>
					</div>
					<!-- </ScrollArea> -->
				</div>

				<!-- Map with markers -->
				<div></div>
			</div>

		</div>
	</section>
</template>

<script setup lang="ts">
import { ref , onMounted } from 'vue'
import ParkingCard from '../components/ParkingCard.vue'

import { Icon } from "@iconify/vue"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { Check, Search } from 'lucide-vue-next'
import {
  Combobox,
  ComboboxAnchor,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
} from '@/components/ui/combobox'

import { ScrollArea } from '@/components/ui/scroll-area'

// Parking store
import { useParkingStore } from '@/stores/ParkingStore'
const parkingStore = useParkingStore()

onMounted(() => {
	parkingStore.fetchParkings()
})

interface City { value: string, label: string }

const cities: City[] = [
  { value: 'default', label: 'All' },
  { value: 'kyiv', label: 'Kyiv' },
  { value: 'lviv', label: 'Lviv' },
  { value: 'chernivtsi', label: 'Chernivtsi' },
]

const cityValue = ref<City | undefined>()

// Filter
const filter = ref('default');
const handleFilter = (value: string) => {
	parkingStore.applyFilter(value)

	/*if (filter.value === 'available_slot') {
		parkingStore.parkings.sort((a, b) => b.available_slots - a.available_slots);
	} else if (filter.value === 'price') {
		parkingStore.parkings.sort((a, b) => a.price - b.price);
	} else {
		parkingStore.fetchParkings();
	}*/

	console.log('Filter:' + value)
}

const handleCity = (value: City) => {
	if (value) {
		parkingStore.applyCityFilter(value.value);
	} else {
		parkingStore.fetchParkings();
	}

	console.log('City:' + value?.value)
}
</script>