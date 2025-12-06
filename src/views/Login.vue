<template>
  <div class="container mx-auto max-w-7xl mt-8">
		<h2 class="text-2xl font-semibold tracking-tight transition-colors">Log in to your Pking account</h2>
		
		<div class="grid grid-cols-2 gap-6 items-center">
			<!-- Signup form -->
			<div class="max-w-md">
				<!-- Form -->
				<form class="mt-16 flex flex-col gap-3" @submit.prevent="handleLogin">
					<div>
						<Label for="email" class="mb-2">Email</Label>
						<Input type="text" id="email" placeholder="jack@gmail.com" v-model="email" />
					</div>

					<div>
						<Label for="password" class="mb-2">Password</Label>
						<Input type="password" id="password" placeholder="..." v-model="password" />
					</div>

					<Button type="submit">Login</Button>
				</form>
			</div>

			<!-- Media -->
			<div class="bg-accent h-full"></div>
		</div>
  </div>
</template>

<script setup lang="ts">
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

import { useRouter } from 'vue-router'
import { ref } from 'vue'

const email = ref('')
const password = ref('')

const router = useRouter()

import { useUserSessionStore } from '@/stores/UserSessionStore'
const userSessionStore = useUserSessionStore()

const handleLogin = async () => {
	// Handle signup logic here
	userSessionStore.login(email.value, password.value)
	router.push({ path: '/profile' })
	/*try {
		const { data, error } = await supabase.auth.signUp({
			email: email.value,
			password: password.value,
		})
		console.log('Signup response data:', data)
		router.push({ path: '/search' })
		if (error) throw error
	}
	catch (error) {
		console.log('Signup error:', error)
	}

	console.log('Signup data:', {
		name: name.value,
		email: email.value,
		password: password.value,
	})
}*/
}
</script>