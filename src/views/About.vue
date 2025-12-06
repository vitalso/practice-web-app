<template>
	<div>
		About {{ defaultStore.count }}
	</div>
</template>

<script setup>
import { useDefaultStore } from '@/stores/DefaultStore'

const defaultStore = useDefaultStore()
</script>