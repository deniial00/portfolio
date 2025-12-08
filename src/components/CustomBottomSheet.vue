<template>
  <!-- Backdrop - No background, just for positioning -->
  <div 
    v-if="isVisible"
    class="fixed inset-0 z-40 pointer-events-none"
  >
    
    <!-- Bottom Sheet - Same width as navigation tabs -->
    <div 
      ref="sheetRef"
      class="absolute bottom-4 left-4 right-4 mx-auto max-w-sm bg-white dark:bg-gray-900 rounded-2xl shadow-2xl pointer-events-auto flex flex-col"
      :class="[
        'transition-transform duration-300 ease-out',
        isDarkTheme ? 'text-white' : 'text-gray-900'
      ]"
      :style="{ 
        transform: `translateY(-${translateY}px)`,
        height: `${currentHeight}px`,
        maxHeight: '90vh'
      }"
      @click.stop
    >
      <!-- Drag Handle -->
      <div 
        class="flex justify-center py-3 cursor-grab active:cursor-grabbing"
        @touchstart="onTouchStart"
        @touchmove="onTouchMove"
        @touchend="onTouchEnd"
        @mousedown="onMouseStart"
        @mousemove="onMouseMove"
        @mouseup="onMouseEnd"
      >
        <div 
          :class="[
            'w-10 h-1 rounded-full pointer-events-none',
            isDarkTheme ? 'bg-gray-600' : 'bg-gray-400'
          ]"
        ></div>
      </div>
      
      <!-- Content -->
      <div class="flex-1 overflow-hidden">
        <div class="h-full overflow-y-auto pb-20">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/* eslint-disable */
import { ref, inject, watch, nextTick } from 'vue'

const isDarkTheme = inject('isDarkTheme')

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  initialHeight: {
    type: Number,
    default: 300
  },
  maxHeight: {
    type: Number,
    default: 600
  }
})

const emit = defineEmits(['update:modelValue', 'close'])

const sheetRef = ref(null)
const isVisible = ref(props.modelValue)
const currentHeight = ref(props.initialHeight)
const translateY = ref(0)

// Touch/Mouse handling
let startY = 0
let startHeight = 0
let isDragging = false

const onTouchStart = (e) => {
  e.stopPropagation()
  startDrag(e.touches[0].clientY)
}

const onMouseStart = (e) => {
  e.stopPropagation()
  startDrag(e.clientY)
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseEnd)
}

const startDrag = (clientY) => {
  startY = clientY
  startHeight = currentHeight.value
  isDragging = true
  translateY.value = 0
}

const onTouchMove = (e) => {
  if (!isDragging) return
  e.preventDefault()
  e.stopPropagation()
  handleDrag(e.touches[0].clientY)
}

const onMouseMove = (e) => {
  if (!isDragging) return
  e.preventDefault()
  e.stopPropagation()
  handleDrag(e.clientY)
}

const handleDrag = (clientY) => {
  const deltaY = startY - clientY
  const newHeight = startHeight + deltaY
  
  if (newHeight < 100) {
    // If dragged too far down, show translate instead
    translateY.value = Math.min(0, newHeight - 100)
  } else if (newHeight > props.maxHeight) {
    // Cap at max height
    currentHeight.value = props.maxHeight
    translateY.value = 0
  } else {
    // Normal resize
    currentHeight.value = newHeight
    translateY.value = 0
  }
}

const onTouchEnd = (e) => {
  e.stopPropagation()
  endDrag()
}

const onMouseEnd = (e) => {
  e.stopPropagation()
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseEnd)
  endDrag()
}

const endDrag = () => {
  if (!isDragging) return
  isDragging = false
  
  // Snap logic - easier closing
  if (translateY.value < -30 || currentHeight.value < 200) {
    // Close sheet - much easier now
    closeSheet()
  } else if (currentHeight.value < props.initialHeight * 0.8) {
    // Snap to initial height
    currentHeight.value = props.initialHeight
    translateY.value = 0
  } else if (currentHeight.value > props.initialHeight * 1.3) {
    // Snap to max height
    currentHeight.value = props.maxHeight
    translateY.value = 0
  }
  
  translateY.value = 0
}

const closeSheet = () => {
  isVisible.value = false
  emit('update:modelValue', false)
  emit('close')
}

const openSheet = () => {
  isVisible.value = true
  currentHeight.value = props.initialHeight
  translateY.value = 0
}

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    openSheet()
  } else {
    isVisible.value = false
  }
})

defineExpose({
  open: openSheet,
  close: closeSheet
})
</script>

<style scoped>
/* Ensure smooth transitions */
.transition-transform {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Disable text selection during drag */
.touch-none {
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}
</style>