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
                <h1 :class="['text-3xl font-bold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">Experience</h1>
                <p :class="isDarkTheme ? 'text-gray-300' : 'text-gray-600'">My professional journey and key achievements</p>
            </div>

            <div class="space-y-6">
                <!-- Experience Item 1 -->
                <div :class="['border rounded-lg p-6 shadow-sm', isDarkTheme ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200']">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 :class="['text-xl font-semibold', isDarkTheme ? 'text-white' : 'text-gray-900']">Senior Full Stack Developer</h3>
                            <p class="text-blue-600 font-medium">Tech Company Inc.</p>
                        </div>
                        <span :class="['text-sm px-3 py-1 rounded-full', isDarkTheme ? 'text-gray-300 bg-gray-700' : 'text-gray-500 bg-gray-100']">2022 - Present</span>
                    </div>
                    <ul :class="['space-y-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Led development of microservices architecture using Node.js and Docker
                        </li>
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Implemented real-time features using WebSocket and Redis
                        </li>
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Mentored junior developers and conducted code reviews
                        </li>
                    </ul>
                </div>

                <!-- Experience Item 2 -->
                <div :class="['border rounded-lg p-6 shadow-sm', isDarkTheme ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200']">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 :class="['text-xl font-semibold', isDarkTheme ? 'text-white' : 'text-gray-900']">Full Stack Developer</h3>
                            <p class="text-blue-600 font-medium">Startup Solutions</p>
                        </div>
                        <span :class="['text-sm px-3 py-1 rounded-full', isDarkTheme ? 'text-gray-300 bg-gray-700' : 'text-gray-500 bg-gray-100']">2020 - 2022</span>
                    </div>
                    <ul :class="['space-y-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Built responsive web applications using Vue.js and Express.js
                        </li>
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Integrated third-party APIs and payment gateways
                        </li>
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Optimized database queries and improved application performance
                        </li>
                    </ul>
                </div>

                <!-- Experience Item 3 -->
                <div :class="['border rounded-lg p-6 shadow-sm', isDarkTheme ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200']">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 :class="['text-xl font-semibold', isDarkTheme ? 'text-white' : 'text-gray-900']">Junior Developer</h3>
                            <p class="text-blue-600 font-medium">Digital Agency</p>
                        </div>
                        <span :class="['text-sm px-3 py-1 rounded-full', isDarkTheme ? 'text-gray-300 bg-gray-700' : 'text-gray-500 bg-gray-100']">2019 - 2020</span>
                    </div>
                    <ul :class="['space-y-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Developed client websites using HTML, CSS, and JavaScript
                        </li>
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Collaborated with designers to implement pixel-perfect designs
                        </li>
                        <li class="flex items-start">
                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></span>
                            Maintained and updated existing web applications
                        </li>
                    </ul>
                </div>
            </div>

            <div :class="['rounded-lg p-4 text-center text-white', isDarkTheme ? 'bg-gradient-to-r from-blue-600 to-purple-700' : 'bg-gradient-to-r from-blue-500 to-purple-600']">
                <p class="font-medium">📄 Download my full CV for more details</p>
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
/* Add any specific styles for the ExperiencePanel here */
</style>