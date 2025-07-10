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
                <h1 class="text-3xl font-bold text-gray-900 mb-4">Skills</h1>
                <p class="text-gray-600">My technical expertise and proficiency levels</p>
            </div>

            <!-- Technical Skills -->
            <div>
                <h2 class="text-2xl font-bold text-gray-900 mb-4">Technical Skills</h2>

                <!-- Frontend -->
                <div class="mb-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Frontend Development</h3>
                    <div class="space-y-3">
                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">Vue.js</span>
                                <span class="text-sm text-gray-500">90%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-green-500 h-2 rounded-full" style="width: 90%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">JavaScript/TypeScript</span>
                                <span class="text-sm text-gray-500">85%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-blue-500 h-2 rounded-full" style="width: 85%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">React</span>
                                <span class="text-sm text-gray-500">80%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-purple-500 h-2 rounded-full" style="width: 80%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">HTML/CSS</span>
                                <span class="text-sm text-gray-500">95%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-orange-500 h-2 rounded-full" style="width: 95%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Backend -->
                <div class="mb-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Backend Development</h3>
                    <div class="space-y-3">
                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">Node.js</span>
                                <span class="text-sm text-gray-500">85%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-green-600 h-2 rounded-full" style="width: 85%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">Python</span>
                                <span class="text-sm text-gray-500">75%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-yellow-500 h-2 rounded-full" style="width: 75%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">Express.js</span>
                                <span class="text-sm text-gray-500">80%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-gray-600 h-2 rounded-full" style="width: 80%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">RESTful APIs</span>
                                <span class="text-sm text-gray-500">90%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-indigo-500 h-2 rounded-full" style="width: 90%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Database -->
                <div class="mb-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Database & Tools</h3>
                    <div class="space-y-3">
                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">MongoDB</span>
                                <span class="text-sm text-gray-500">85%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-green-600 h-2 rounded-full" style="width: 85%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">PostgreSQL</span>
                                <span class="text-sm text-gray-500">80%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-blue-600 h-2 rounded-full" style="width: 80%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">Docker</span>
                                <span class="text-sm text-gray-500">75%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-blue-400 h-2 rounded-full" style="width: 75%"></div>
                            </div>
                        </div>

                        <div class="skill-bar">
                            <div class="flex justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">AWS</span>
                                <span class="text-sm text-gray-500">70%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-orange-600 h-2 rounded-full" style="width: 70%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Soft Skills -->
            <div>
                <h2 class="text-2xl font-bold text-gray-900 mb-4">Soft Skills</h2>
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                        <div class="text-2xl mb-2">🎯</div>
                        <h3 class="font-semibold text-blue-900">Problem Solving</h3>
                    </div>
                    <div class="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                        <div class="text-2xl mb-2">👥</div>
                        <h3 class="font-semibold text-green-900">Team Leadership</h3>
                    </div>
                    <div class="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                        <div class="text-2xl mb-2">💬</div>
                        <h3 class="font-semibold text-purple-900">Communication</h3>
                    </div>
                    <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                        <div class="text-2xl mb-2">🔄</div>
                        <h3 class="font-semibold text-yellow-900">Adaptability</h3>
                    </div>
                </div>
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
/* Add any specific styles for the SkillsPanel here */
</style>