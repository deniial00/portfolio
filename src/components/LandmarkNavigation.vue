<template>
  <div :class="['landmark-navigation', { 'bg-gray-900 text-white': isDarkTheme, 'bg-white text-gray-900': !isDarkTheme }]">
    <ul>
      <li v-for="landmark in props.landmarks" :key="landmark.id" class="landmark-item">
        <button @click="navigateTo(landmark)" class="font-semibold text-l w-full text-left hover:bg-gray-200 rounded py-2 pl-2">
          {{ landmark.label }}
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { defineProps, inject } from 'vue';

const props = defineProps({
  landmarks: Array,
  navigateTo: Function
});

const isDarkTheme = inject('isDarkTheme');
</script>

<style>
.panel-minimized {
  &.landmark-item {
    pointer-events: none;
  }
}

</style>

<style scoped>
.landmark-navigation {
  z-index: 100;
  border-radius: 0.5rem;
  transition: background-color 0.3s;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.landmark-navigation ul {
  display: flex;
  flex-direction: column;
  flex: 1;
  margin: 0;
  padding: 0;
  list-style: none;
}

.landmark-item {
  flex: 1;
  display: flex;
}

.landmark-item button {
  flex: 1;

  &:hover {
    color: var(--color-gray-900);
  }
}
</style> 