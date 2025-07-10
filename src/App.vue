<template>
  <div :class="{ 'dark': isDarkTheme }">
    <!-- Theme transition overlay -->
    <div 
      v-if="isTransitioning" 
      :class="[
        'fixed inset-0 pointer-events-none transition-all duration-700 ease-in-out',
        isDarkTheme ? 'bg-gray-900/80' : 'bg-white/80'
      ]"
      :style="{
        clipPath: `circle(${circleRadius}px at ${circleX}px ${circleY}px)`,
        zIndex: 9999,
        backdropFilter: 'blur(2px)'
      }"
    ></div>
    
    <div class="absolute top-4 left-4 z-50">
      <button
        @click="handleThemeToggle"
        ref="themeButton"
        :class="[
          'rounded-full shadow-lg p-2 transition-all duration-200 flex items-center justify-center cursor-pointer transform hover:scale-105',
          isDarkTheme ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200 hover:bg-gray-100'
        ]"
        aria-label="Toggle dark mode"
      >
        <svg v-if="!isDarkTheme" class="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2" fill="none"/>
          <path d="M12 4.75V3m0 18v-1.75m7.07-10.32l1.23-1.23m-14.14 0l1.23 1.23m12.02 12.02l-1.23-1.23m-10.32 0l-1.23 1.23M21 12h-1.75M3 12h1.75m12.02-7.07l-1.23 1.23m-10.32 0l-1.23-1.23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg v-else class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z"/>
        </svg>
      </button>
    </div>
    <router-view />
  </div>
</template>

<script>
import { ref, provide, nextTick, onMounted } from 'vue'

export default {
  name: 'App',
  setup() {
    const isDarkTheme = ref(false)
    const isTransitioning = ref(false)
    const circleRadius = ref(0)
    const circleX = ref(0)
    const circleY = ref(0)
    const themeButton = ref(null)
    const isMobile = ref(false);

    
    const initializeTheme = () => {
      if (typeof window !== 'undefined') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        isDarkTheme.value = systemPrefersDark
      }
    }
    
    const toggleTheme = () => {
      isDarkTheme.value = !isDarkTheme.value
    }
    
    const handleThemeToggle = async () => {
      if (isTransitioning.value) return
      
      // Get button position for circle animation
      const buttonRect = themeButton.value.getBoundingClientRect()
      circleX.value = buttonRect.left + buttonRect.width / 2
      circleY.value = buttonRect.top + buttonRect.height / 2
      
      // Calculate max radius to cover entire screen
      const maxRadius = Math.sqrt(
        Math.pow(Math.max(circleX.value, window.innerWidth - circleX.value), 2) +
        Math.pow(Math.max(circleY.value, window.innerHeight - circleY.value), 2)
      )
      
      // Start animation
      isTransitioning.value = true
      circleRadius.value = 0
      
      // Wait for next frame, then start expanding
      await nextTick()
      requestAnimationFrame(() => {
        circleRadius.value = maxRadius
      })
      
      // Toggle theme after a short delay
      setTimeout(() => {
        toggleTheme()
      }, 350)
      
      // End animation
      setTimeout(() => {
        isTransitioning.value = false
        circleRadius.value = 0
      }, 700)
    }
    
    provide('isDarkTheme', isDarkTheme)
    provide('toggleTheme', toggleTheme)
    provide('isMobile', isMobile)
    initializeTheme()
    
    onMounted(() => {
      isMobile.value = window.innerWidth < 768;
    });

    return { 
      isDarkTheme, 
      toggleTheme, 
      handleThemeToggle,
      isTransitioning,
      circleRadius,
      circleX,
      circleY,
      themeButton
    }
  }
}
</script>

<style>
#app {
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  height: 100vh;
  overflow: hidden;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
}

button:hover {
  cursor: pointer;
}
</style>
