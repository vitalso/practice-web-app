<template>
  <RouterLink
		:to="'parkings/' + item.id"
		class="flex rounded-xl shadow-md outline outline-border/70 p-5 relative hover:shadow-lg transition-all cursor-pointer gap-6 items-start justify-between"
	>
		<div>
			<h5 class="text-base text-muted-foreground font-semibold tracking-tight mb-2">{{ item.name }}</h5>
			<div class="flex items-center gap-1.5 text-sm text-secondary mb-2">
				<Icon icon="mdi-light:map-marker" />
				{{ item.city + ', ' + item.address }}
			</div>
			<div class="flex items-center gap-1.5 text-sm text-secondary">
				<Icon icon="mdi-light:clock" />
				{{ item.working_hours }}
			</div>
		</div>

		<div class="flex gap-5 items-start">
			<Badge class="bg-[#D5FDE9] text-[#36AC6E]">Available</Badge>

			<div class="text-secondary text-sm">
				<p class="mb-2">Parking slots</p>
				<p class="mb-2"><b class="font-medium text-[26px] text-mutted-foreground">{{ item.available_slots }}</b> / {{ item.total_slots }}</p>
			</div>

			<!-- Price -->
			<div class="border-l pl-5 text-secondary text-sm">
				<p class="mb-2">$ Per Hour</p>
				<p class="text-2xl font-medium">₴{{ item.price_per_hour }}</p>
			</div>
		</div>
  </RouterLink>
</template>

<script setup>
import { Icon } from "@iconify/vue"
import { Badge } from '@/components/ui/badge'

const props = defineProps({
	item: Object
})
</script>