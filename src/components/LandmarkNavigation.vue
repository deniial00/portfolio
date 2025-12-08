<template>
  <div
    :class="['landmark-navigation p-8', { 'bg-gray-900 text-white': isDarkTheme, 'bg-white text-gray-900': !isDarkTheme }]">
    <div>
      <h1 :class="['text-3xl font-bold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">Navigation</h1>
    </div>
    <ul>
      <li v-for="landmark in props.landmarks" :key="landmark.id" class="landmark-item">
        <button @click="navigateTo(landmark)"
          class="font-semibold text-l w-full text-left hover:bg-gray-200 hover:text-gray-900 rounded py-2">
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

<style scoped>
.landmark-navigation {
  z-index: 100;
  border-radius: 0.5rem;
  transition: background-color 0.3s;
}

.landmark-navigation ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>