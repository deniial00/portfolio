<template>
  <transition name="panel-slide" mode="out-in">
    <div
      v-if="isVisible"
      :class="[
        'fixed top-8 right-8 bottom-8 w-full max-w-md z-40',
        'rounded-2xl backdrop-blur-xl',
        'border border-opacity-20 overflow-hidden',
        isDarkTheme ? 'bg-gray-900/95 border-gray-700 text-white' : 'bg-white/95 border-gray-200 text-gray-900'
      ]"
    >
      <!-- Content Area with Smooth Transitions -->
      <div class="h-full overflow-y-auto scrollbar-hidden">
        <transition name="content-fade" mode="out-in">
          <slot />
        </transition>
      </div>
    </div>
  </transition>
</template>

<script setup>
/* eslint-disable */
import { inject, computed } from 'vue'

const isDarkTheme = inject('isDarkTheme')

const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  }
})

const isVisible = computed(() => props.visible)
</script>

<style scoped>
/* Hide scrollbar while keeping functionality */
.scrollbar-hidden {
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

.scrollbar-hidden::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

/* Panel slide-in animation from right */
.panel-slide-enter-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.panel-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.6, 1);
}

.panel-slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.panel-slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

/* Content fade transition for panel switching */
.content-fade-enter-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.content-fade-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.6, 1);
}

.content-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}

.content-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}

/* iOS-style backdrop blur effect */
.desktop-panel {
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
}
</style>