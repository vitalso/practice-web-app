<template>
  <div class="container mx-auto max-w-7xl mt-8">
		<h2 class="text-2xl font-semibold tracking-tight transition-colors">Get started with a Pking account</h2>
		
		<div class="grid grid-cols-2 gap-6 items-center">
			<!-- Signup form -->
			<div class="max-w-md">
				<!-- Form -->
				<form class="mt-16 flex flex-col gap-3" @submit.prevent="handleSignup">
					<div>
						<Label for="name" class="mb-2">Name</Label>
						<Input type="text" id="name" placeholder="Jack" v-model="name" />
					</div>

					<div>
						<Label for="email" class="mb-2">Email</Label>
						<Input type="text" id="email" placeholder="jack@gmail.com" v-model="email" />
					</div>

					<div>
						<Label for="password" class="mb-2">Password</Label>
						<Input type="password" id="password" placeholder="..." v-model="password" />
					</div>

					<Button type="submit">Signup</Button>
				</form>

				<p class="text-center text-sm my-8">Already have an account</p>

				<RouterLink to="/login">
					<Button variant="outline" class="w-full">Login</Button>
				</RouterLink>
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

import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const password = ref('')
const router = useRouter()

const handleSignup = async () => {
	// Handle signup logic here
	try {
		const { data, error } = await supabase.auth.signUp({
			email: email.value,
			password: password.value,
		})
		console.log('Signup response data:', data)
		router.push({ path: '/search' })
		/*name.value = ''
		email.value = ''
		password.value = ''*/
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
}
</script>