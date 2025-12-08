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
        <svg v-if="!isDarkTheme" class="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 512 512">
          <path d="M256,144c-61.75,0-112,50.25-112,112s50.25,112,112,112s112-50.25,112-112S317.75,144,256,144z M256,336    c-44.188,0-80-35.812-80-80c0-44.188,35.812-80,80-80c44.188,0,80,35.812,80,80C336,300.188,300.188,336,256,336z M256,112    c8.833,0,16-7.167,16-16V64c0-8.833-7.167-16-16-16s-16,7.167-16,16v32C240,104.833,247.167,112,256,112z M256,400    c-8.833,0-16,7.167-16,16v32c0,8.833,7.167,16,16,16s16-7.167,16-16v-32C272,407.167,264.833,400,256,400z M380.438,154.167    l22.625-22.625c6.25-6.25,6.25-16.375,0-22.625s-16.375-6.25-22.625,0l-22.625,22.625c-6.25,6.25-6.25,16.375,0,22.625    S374.188,160.417,380.438,154.167z M131.562,357.834l-22.625,22.625c-6.25,6.249-6.25,16.374,0,22.624s16.375,6.25,22.625,0    l22.625-22.624c6.25-6.271,6.25-16.376,0-22.625C147.938,351.583,137.812,351.562,131.562,357.834z M112,256    c0-8.833-7.167-16-16-16H64c-8.833,0-16,7.167-16,16s7.167,16,16,16h32C104.833,272,112,264.833,112,256z M448,240h-32    c-8.833,0-16,7.167-16,16s7.167,16,16,16h32c8.833,0,16-7.167,16-16S456.833,240,448,240z M131.541,154.167    c6.251,6.25,16.376,6.25,22.625,0c6.251-6.25,6.251-16.375,0-22.625l-22.625-22.625c-6.25-6.25-16.374-6.25-22.625,0    c-6.25,6.25-6.25,16.375,0,22.625L131.541,154.167z M380.459,357.812c-6.271-6.25-16.376-6.25-22.625,0    c-6.251,6.25-6.271,16.375,0,22.625l22.625,22.625c6.249,6.25,16.374,6.25,22.624,0s6.25-16.375,0-22.625L380.459,357.812z" fill="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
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
