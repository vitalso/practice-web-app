<template>
	<section class="my-6">
		<div class="container mx-auto max-w-7xl">
			<div class="flex justify-between">
				<div>
					<h1 class="text-3xl font-semibold tracking-tight lg:text-4xl mb-3">Search Parking</h1>
					<p class="text-foreground/70">This is the Search Parking page.</p>
				</div>

				<!-- Filter -->
				<div class="flex gap-6 items-center">
					<Combobox v-model="cityValue" by="cityValue" @update:model-value="handleCity">
						<ComboboxAnchor>
							<div class="relative w-full max-w-sm items-center">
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
						<p class="text-sm font-medium">Filter by</p>
						<Select v-model="filter" @update:model-value="handleFilter">
							<SelectTrigger>
								<SelectValue placeholder="Default" />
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
			</div>
		</div>
	</section>

	<section class="my-6">
		<div class="container mx-auto max-w-7xl">
			<div class="grid grid-cols-2 gap-6">
				<div class="flex flex-col gap-4">
					<ParkingCard
						v-for="parking in parkingStore.filteredParkings"
						:key="parking.id"
						:item="parking"
					>
					</ParkingCard>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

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

interface City { value: string, label: string }

const cities: City[] = [
  { value: 'default', label: 'All' },
  { value: 'kyiv', label: 'Kyiv' },
  { value: 'lviv', label: 'Lviv' },
  { value: 'chernivtsi', label: 'Chernivtsi' },
]

const cityValue = ref<City | undefined>()

import ParkingCard from '@/components/ParkingCard.vue'

import { onMounted } from 'vue'

import { useParkingStore } from '@/stores/ParkingStore'

const parkingStore = useParkingStore();

onMounted(() => {
	parkingStore.fetchParkings();
});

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