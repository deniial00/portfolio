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
                <h1 :class="['text-3xl font-bold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">Education</h1>
                <p :class="isDarkTheme ? 'text-gray-300' : 'text-gray-600'">My academic background and continuous learning</p>
            </div>

            <div class="space-y-6">
                <!-- Education Item 1 -->
                <div :class="['border rounded-lg p-6 shadow-sm', isDarkTheme ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200']">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 :class="['text-xl font-semibold', isDarkTheme ? 'text-white' : 'text-gray-900']">Master of Science in Computer Science</h3>
                            <p class="text-blue-600 font-medium">Technical University</p>
                        </div>
                        <span :class="['text-sm px-3 py-1 rounded-full', isDarkTheme ? 'text-gray-300 bg-gray-700' : 'text-gray-500 bg-gray-100']">2017 - 2019</span>
                    </div>
                    <div :class="isDarkTheme ? 'text-gray-300' : 'text-gray-700'">
                        <p class="mb-2">Specialized in software engineering and distributed systems</p>
                        <p class="text-sm">Thesis: "Scalable Microservices Architecture for Modern Web Applications"</p>
                    </div>
                </div>

                <!-- Education Item 2 -->
                <div :class="['border rounded-lg p-6 shadow-sm', isDarkTheme ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200']">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 :class="['text-xl font-semibold', isDarkTheme ? 'text-white' : 'text-gray-900']">Bachelor of Science in Information
                                Technology</h3>
                            <p class="text-blue-600 font-medium">University of Applied Sciences</p>
                        </div>
                        <span :class="['text-sm px-3 py-1 rounded-full', isDarkTheme ? 'text-gray-300 bg-gray-700' : 'text-gray-500 bg-gray-100']">2014 - 2017</span>
                    </div>
                    <div :class="isDarkTheme ? 'text-gray-300' : 'text-gray-700'">
                        <p class="mb-2">Focus on web development and database management</p>
                        <p class="text-sm">Graduated with honors (GPA: 3.8/4.0)</p>
                    </div>
                </div>
            </div>

            <!-- Certifications -->
            <div>
                <h2 :class="['text-2xl font-bold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">Certifications</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200']">
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-green-300' : 'text-green-900']">AWS Certified Developer</h3>
                        <p :class="['text-sm', isDarkTheme ? 'text-green-400' : 'text-green-700']">Amazon Web Services</p>
                        <p :class="['text-xs mt-2', isDarkTheme ? 'text-green-500' : 'text-green-600']">Valid until 2025</p>
                    </div>
                    <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200']">
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-blue-300' : 'text-blue-900']">Vue.js Certification</h3>
                        <p :class="['text-sm', isDarkTheme ? 'text-blue-400' : 'text-blue-700']">Vue School</p>
                        <p :class="['text-xs mt-2', isDarkTheme ? 'text-blue-500' : 'text-blue-600']">Completed 2023</p>
                    </div>
                    <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-purple-900/20 border-purple-700' : 'bg-purple-50 border-purple-200']">
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-purple-300' : 'text-purple-900']">MongoDB Developer</h3>
                        <p :class="['text-sm', isDarkTheme ? 'text-purple-400' : 'text-purple-700']">MongoDB University</p>
                        <p :class="['text-xs mt-2', isDarkTheme ? 'text-purple-500' : 'text-purple-600']">Completed 2023</p>
                    </div>
                    <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-yellow-900/20 border-yellow-700' : 'bg-yellow-50 border-yellow-200']">
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-yellow-300' : 'text-yellow-900']">Docker Certified</h3>
                        <p :class="['text-sm', isDarkTheme ? 'text-yellow-400' : 'text-yellow-700']">Docker Inc.</p>
                        <p :class="['text-xs mt-2', isDarkTheme ? 'text-yellow-500' : 'text-yellow-600']">Completed 2022</p>
                    </div>
                </div>
            </div>

            <!-- Continuous Learning -->
            <div :class="['rounded-lg p-4', isDarkTheme ? 'bg-gray-800' : 'bg-gray-50']">
                <h3 :class="['font-semibold mb-2', isDarkTheme ? 'text-white' : 'text-gray-900']">Continuous Learning</h3>
                <p :class="['text-sm', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
                    I believe in lifelong learning and regularly take online courses, attend tech conferences,
                    and participate in coding workshops to stay current with industry trends and technologies.
                </p>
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
/* Add any specific styles for the EducationPanel here */
</style>