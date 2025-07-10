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
      path: '/about',
      name: 'About',
      component: MapNavigation,
      props: { panel: 'about' }
    },
    {
      path: '/experience',
      name: 'Experience',
      component: MapNavigation,
      props: { panel: 'experience' }
    },
    {
      path: '/education',
      name: 'Education',
      component: MapNavigation,
      props: { panel: 'education' }
    },
    {
      path: '/skills',
      name: 'Skills',
      component: MapNavigation,
      props: { panel: 'skills' }
    },
    {
      path: '/projects',
      name: 'Projects',
      component: MapNavigation,
      props: { panel: 'projects' }
    },
    {
      path: '/contact',
      name: 'Contact',
      component: MapNavigation,
      props: { panel: 'contact' }
    }
  ]
})

createApp(App).use(router).mount('#app')
