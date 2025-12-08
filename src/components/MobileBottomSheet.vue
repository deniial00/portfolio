<template>
  <BottomSheet
    ref="bottomSheetRef"
    v-model="isOpen"
    :snap-points="snapPoints"
    :initial-snap-point="300"
    :blocking="false"
    :close-on-backdrop="true"
    :teleport="true"
    :style="{
      '--vsbs-backdrop-bg': 'rgba(0, 0, 0, 0.3)',
      '--vsbs-content-border-radius': '16px 16px 0 0',
      '--vsbs-max-height': '90vh'
    }"
    @snap="onSnap"
    @close="onClose"
  >
    <!-- Drag Handle -->
    <template #header>
      <div class="flex justify-center py-3">
        <div :class="[
          'w-10 h-1 rounded-full',
          isDarkTheme ? 'bg-gray-600' : 'bg-gray-400'
        ]"></div>
      </div>
    </template>

    <!-- Content -->
    <div :class="[
      'rounded-t-2xl overflow-hidden min-h-0',
      isDarkTheme ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
    ]" style="height: 100%;">
      <div class="overflow-y-auto scrollbar-hidden" style="height: 100%;">
        <slot />
      </div>
    </div>
  </BottomSheet>
</template>

<script setup>
/* eslint-disable */
import { ref, inject, watch } from 'vue'
import BottomSheet from '@douxcode/vue-spring-bottom-sheet'

const isDarkTheme = inject('isDarkTheme')

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'snap', 'close'])

const bottomSheetRef = ref(null)
const isOpen = ref(props.modelValue)

// Try using simpler snap points - maybe the package expects different values
const snapPoints = [300, 600] // 300px and 600px heights

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  isOpen.value = newValue
})

// Watch for internal changes
watch(isOpen, (newValue) => {
  emit('update:modelValue', newValue)
})

const onSnap = (snapPoint) => {
  emit('snap', snapPoint)
}

const onClose = () => {
  isOpen.value = false
  emit('close')
}

// Methods to control the sheet programmatically
const open = () => {
  isOpen.value = true
}

const close = () => {
  isOpen.value = false
}

const snapTo = (point) => {
  if (bottomSheetRef.value) {
    bottomSheetRef.value.snapTo(point)
  }
}

defineExpose({
  open,
  close,
  snapTo
})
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

/* Ensure proper bottom sheet styling */
:deep(.bottom-sheet) {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Fix backdrop positioning */
:deep(.vue-spring-bottom-sheet-backdrop) {
  background: rgba(0, 0, 0, 0.2) !important;
  backdrop-filter: blur(4px);
}

/* Ensure content doesn't overflow */
:deep(.vue-spring-bottom-sheet-content) {
  border-radius: 16px 16px 0 0 !important;
  overflow: hidden;
}
</style>