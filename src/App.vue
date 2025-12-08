<script lang="ts" setup>
  import { SunIcon, MoonIcon } from 'lucide-vue-next';
  import { ref, provide, nextTick, onMounted, type Ref } from 'vue'
  
  const isDarkTheme: Ref<boolean> = ref(false)
  const isTransitioning: Ref<boolean> = ref(false)
  const circleRadius: Ref<number> = ref(0)
  const circleX: Ref<number> = ref(0)
  const circleY: Ref<number> = ref(0)
  const themeButton: Ref<HTMLButtonElement | null> = ref(null)
  const isMobile: Ref<boolean> = ref(false)

  const initializeTheme = (): void => {
    if (typeof window !== 'undefined') {
      const systemPrefersDark: boolean = window.matchMedia('(prefers-color-scheme: dark)').matches
      isDarkTheme.value = systemPrefersDark
    }
  }
  
  const toggleTheme = (): void => {
    isDarkTheme.value = !isDarkTheme.value
  }
  
  const handleThemeToggle = async (): Promise<void> => {
    if (isTransitioning.value) return
    
    // Get button position for circle animation
    const buttonRect: DOMRect = themeButton.value!.getBoundingClientRect()
    circleX.value = buttonRect.left + buttonRect.width / 2
    circleY.value = buttonRect.top + buttonRect.height / 2
    
    // Calculate max radius to cover entire screen
    const maxRadius: number = Math.sqrt(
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
    isMobile.value = window.innerWidth < 768
  })
</script>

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
        <SunIcon v-if="!isDarkTheme" class="w-6 h-6" color="gray"  :size="128"/>  
        <MoonIcon v-else class="w-6 h-6" color="white" :size="128"/>
      </button>
    </div>
    <router-view />
  </div>
</template>

<style>
#app {
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  height: 100vh;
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
