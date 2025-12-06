<template>
    <div class="block rounded-xl shadow-xs outline outline-secondary p-3 relative hover:bg-accent-foreground/5 transition-all cursor-pointer">
        {{ booking.parkings.name }} - {{ booking.status }}
        <div class="text-sm text-foreground/70 mt-1">
            {{ booking.parkings.city }}, {{ booking.parkings.address }}
        </div>
        <div class="text-sm text-foreground/50 mt-1">
            {{ new Date(booking.start_time).toLocaleString() }} - {{ new Date(booking.end_time).toLocaleString() }}
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    booking: any
}>()
</script>