<template>
  <transition name="fade">
    <div v-if="visible" :class="panelClass" :style="panelStyle" @touchstart="onTouchStart" @touchmove="onTouchMove" @touchend="onTouchEnd">
      <div class="panel-content p-8 ">
        <transition name="slide-fade" mode="out-in">
          <slot />
        </transition>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, inject } from 'vue';

const isDarkTheme = inject('isDarkTheme');
const isMobile = inject('isMobile')
const currentPanel = inject('currentPanel')

const visible = ref(true);
const maximized = ref(false);
let startY = 0;
let currentY = 0;
let dragging = false;
const dragOffset = ref(0);

const panelClass = computed(() => {
  return [
    'fixed z-40 shadow-2xl opacity-95',
    dragging ? '' : 'transition-all duration-300',
    !isDarkTheme?.value ? 'bg-white text-gray-900' : 'bg-gray-900 text-white',
    isMobile.value
      ? maximized.value
        ? 'left-0 right-0 bottom-0 top-12 rounded-t-2xl' // maximized mobile
        : 'panel-minimized left-0 right-0 bottom-0 h-16 rounded-t-2xl'   // minimized mobile
      : currentPanel.value === null
        ? 'top-8 right-8 bottom-8 w-full max-w-md rounded-2xl max-h-min' // maximized desktop
        : 'top-8 right-8 bottom-8 w-full max-w-md rounded-2xl overflow-y-scroll'
  ];
});

const panelStyle = computed(() => {
  if (!isMobile.value || !dragging) return {};
  return {
    transform: `translateY(${dragOffset.value}px)`,
    transition: dragging ? 'none' : 'transform 0.3s ease-out'
  };
});

const onTouchStart = (e) => {
  if (!isMobile.value) return;
  dragging = true;
  startY = e.touches[0].clientY;
};
const onTouchMove = (e) => {
  if (!dragging) return;
  e.preventDefault();
  currentY = e.touches[0].clientY;
  const deltaY = currentY - startY;
  
  // Apply drag constraints
  if (maximized.value) {
    // When maximized, only allow downward dragging
    dragOffset.value = Math.max(0, deltaY);
  } else {
    // When minimized, allow both up and down dragging
    dragOffset.value = deltaY;
  }
};
const onTouchEnd = () => {
  if (!dragging) return;
  const deltaY = currentY - startY;
  
  // Reset drag offset with animation
  dragOffset.value = 0;
  
  if (deltaY > 60 && maximized.value) {
    maximized.value = false; // swipe down to minimize
  } else if (deltaY < -60 && !maximized.value) {
    maximized.value = true; // swipe up to maximize
  } else if (deltaY > 60 && !maximized.value) {
    visible.value = false; // swipe down to close when minimized
  }
  
  dragging = false;
  startY = 0;
  currentY = 0;
};
</script>

<style scoped>
.panel-minimized .panel-content {
  overflow: hidden;
}

.panel-content {
  overflow: auto;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

.panel-content::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}

</style>