<template>
  <div class="space-y-6">
      <!-- Back Button -->
      <div class="flex items-center mb-4">
        <button 
          @click="goBack" 
          :class="[
            'flex items-center px-3 py-2 rounded-lg transition-colors',
            isDarkTheme ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
          ]"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
      </div>
      
      <div class="text-center">
        <h1 :class="['text-3xl font-bold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">About Me</h1>
        <img
          :src="require('@/assets/thats-me.webp')"
          alt="Photo of Daniel H."
          class="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-white shadow-lg"
        />
      </div>

      <div class="prose max-w-none">
        <p :class="['leading-relaxed mb-4', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
          I'm a passionate full-stack developer with expertise in modern web technologies.
          My journey in software development began several years ago, and I've since worked
          on diverse projects ranging from enterprise applications to innovative startups.
        </p>

        <p :class="['leading-relaxed mb-4', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
          I believe in writing clean, maintainable code and creating user experiences that
          are both functional and delightful. My approach combines technical excellence with
          a deep understanding of user needs and business requirements.
        </p>

        <p :class="['leading-relaxed', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
          When I'm not coding, you can find me exploring new technologies, contributing to
          open-source projects, or sharing knowledge with the developer community.
        </p>
      </div>

      <div :class="['rounded-lg p-4', isDarkTheme ? 'bg-gray-800' : 'bg-gray-50']">
        <h3 :class="['font-semibold mb-2', isDarkTheme ? 'text-white' : 'text-gray-900']">What I Do</h3>
        <ul :class="['space-y-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
          <li class="flex items-center">
            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
            Full-stack web development
          </li>
          <li class="flex items-center">
            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
            UI/UX design and implementation
          </li>
          <li class="flex items-center">
            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
            Database design and optimization
          </li>
          <li class="flex items-center">
            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
            Technical consulting and architecture
          </li>
        </ul>
      </div>
  </div>
</template>

<script setup>
import { inject, defineProps } from 'vue'

defineProps({
  goBack: {
    type: Function,
    required: true
  }
})

const isDarkTheme = inject('isDarkTheme')
</script>

<style scoped>
/* Add any specific styles for the ContactPanel here */
</style>