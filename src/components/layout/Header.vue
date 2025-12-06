<template>
	<header class="py-4 border-b border-border/40">
		<div class="container mx-auto max-w-7xl">
			<div class="flex items-center">
				<!-- Logo -->
				<RouterLink to="/" class="font-bold text-xl text-primary">Pking</RouterLink>

				<!-- Menu -->
				<NavigationMenu class="ml-auto">
					<NavigationMenuList>
						<NavigationMenuItem>
							<RouterLink to="/">
								<NavigationMenuLink>How it works</NavigationMenuLink>
							</RouterLink>
						</NavigationMenuItem>

						<NavigationMenuItem>
							<RouterLink to="/about">
								<NavigationMenuLink>About</NavigationMenuLink>
							</RouterLink>
						</NavigationMenuItem>

						<NavigationMenuItem>
							<RouterLink to="/search">
								<NavigationMenuLink>Search parking</NavigationMenuLink>
							</RouterLink>
						</NavigationMenuItem>
					</NavigationMenuList>
				</NavigationMenu>

				<!-- Button -->
				<div class="ml-auto">
					<!-- Log out -->
					<Button
						variant="link"
						class="px-0 hover:cursor-pointer"
						v-if="userSessionStore.session"
						@click="userSessionStore.logout()"
					>
						Log out
					</Button>

					<div
						class="space-x-4"
						v-else
					>
						<RouterLink to="/login">
							<Button
								variant="link"
								class="hover:cursor-pointer text-foreground"
							>
								Login
							</Button>
						</RouterLink>
						<RouterLink to="/signup">
							<Button>Signup</Button>
						</RouterLink>
					</div>
				</div>
			</div>
		</div>
	</header>
</template>

<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from '@/components/ui/navigation-menu'

import { Button } from '@/components/ui/button'

import { useUserSessionStore } from '@/stores/UserSessionStore'
const userSessionStore = useUserSessionStore()
userSessionStore.initAuthListener()
</script>