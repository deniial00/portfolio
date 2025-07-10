import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/tailwind.css'
import 'maplibre-gl/dist/maplibre-gl.css'
import MapNavigation from './views/MapNavigation.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: MapNavigation,
      props: { panel: null }
    },
    {
      path: '/:panel/:id?',
      name: 'Experience',
      component: MapNavigation,
      props: true
    }
  ]
})

createApp(App).use(router).mount('#app')
