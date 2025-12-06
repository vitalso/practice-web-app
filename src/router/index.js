import { createWebHistory, createRouter } from 'vue-router'

import Home from '../views/Home.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/parkings/:id', name: 'parking-detail', component: () => import('../views/ParkingDetail.vue') },
  { path: '/search' , name: 'search-parking' , component: () => import('../views/SearchParking.vue') },
  { path: '/signup' , name: 'signup' , component: () => import('../views/SignUp.vue') },
  { path: '/login' , name: 'login' , component: () => import('../views/Login.vue') },
  { path: '/profile', name: 'profile', component: () => import('../views/Profile.vue') },
]

const router = createRouter({
  // history: createMemoryHistory(),
  history: createWebHistory(),
  routes,
})

export default router