<template>
    <div class="space-y-6 p-8">
        <!-- Back Button -->
        <div class="flex items-center mb-4">
            <button @click="goBack" :class="[
                'flex items-center px-2 mr-2 rounded-lg transition-colors',
                isDarkTheme ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
            ]">
                <svg class="w-5 h-5 m-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <h1 :class="['text-3xl font-bold', isDarkTheme ? 'text-white' : 'text-gray-900']">Projects</h1>
        </div>

        <div class="text-center">
            <p :class="isDarkTheme ? 'text-gray-400' : 'text-gray-600'">Featured projects and portfolio highlights</p>
        </div>

        <div class="grid grid-cols-1 gap-6">
            <!-- Project 1 -->
            <div :class="[
                'rounded-lg shadow-sm overflow-hidden border',
                isDarkTheme ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            ]">
                <div class="h-48 bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
                    <div class="text-white text-center">
                        <div class="text-4xl mb-2">🚀</div>
                        <h3 class="text-xl font-bold">E-Commerce Platform</h3>
                    </div>
                </div>
                <div class="p-6">
                    <h3 :class="['text-xl font-semibold mb-2', isDarkTheme ? 'text-white' : 'text-gray-900']">E-Commerce Platform</h3>
                    <p :class="['mb-4', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
                        Full-stack e-commerce solution with real-time inventory management,
                        payment processing, and advanced analytics dashboard.
                    </p>
                    <div class="flex flex-wrap gap-2 mb-4">
                        <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Vue.js</span>
                        <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Node.js</span>
                        <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">MongoDB</span>
                        <span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Stripe</span>
                    </div>
                    <div class="flex space-x-3">
                        <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                            View Demo
                        </button>
                        <button :class="[
                            'px-4 py-2 border rounded-md transition-colors',
                            isDarkTheme 
                                ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        ]">
                            GitHub
                        </button>
                    </div>
                </div>
            </div>

            <!-- Project 2 -->
            <div :class="[
                'rounded-lg shadow-sm overflow-hidden border',
                isDarkTheme ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            ]">
                <div class="h-48 bg-gradient-to-br from-green-400 to-blue-600 flex items-center justify-center">
                    <div class="text-white text-center">
                        <div class="text-4xl mb-2">📊</div>
                        <h3 class="text-xl font-bold">Analytics Dashboard</h3>
                    </div>
                </div>
                <div class="p-6">
                    <h3 :class="['text-xl font-semibold mb-2', isDarkTheme ? 'text-white' : 'text-gray-900']">Real-time Analytics Dashboard</h3>
                    <p :class="['mb-4', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
                        Interactive dashboard for data visualization with real-time updates,
                        custom charts, and advanced filtering capabilities.
                    </p>
                    <div class="flex flex-wrap gap-2 mb-4">
                        <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">React</span>
                        <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">D3.js</span>
                        <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">WebSocket</span>
                        <span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Redis</span>
                    </div>
                    <div class="flex space-x-3">
                        <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                            View Demo
                        </button>
                        <button :class="[
                            'px-4 py-2 border rounded-md transition-colors',
                            isDarkTheme 
                                ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        ]">
                            GitHub
                        </button>
                    </div>
                </div>
            </div>

            <!-- Project 3 -->
            <div :class="[
                'rounded-lg shadow-sm overflow-hidden border',
                isDarkTheme ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            ]">
                <div class="h-48 bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
                    <div class="text-white text-center">
                        <div class="text-4xl mb-2">🎨</div>
                        <h3 class="text-xl font-bold">Design System</h3>
                    </div>
                </div>
                <div class="p-6">
                    <h3 :class="['text-xl font-semibold mb-2', isDarkTheme ? 'text-white' : 'text-gray-900']">Component Design System</h3>
                    <p :class="['mb-4', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">
                        Comprehensive design system with reusable components, documentation,
                        and automated testing for consistent UI across applications.
                    </p>
                    <div class="flex flex-wrap gap-2 mb-4">
                        <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Vue.js</span>
                        <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Storybook</span>
                        <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Tailwind</span>
                        <span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Jest</span>
                    </div>
                    <div class="flex space-x-3">
                        <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                            View Demo
                        </button>
                        <button :class="[
                            'px-4 py-2 border rounded-md transition-colors',
                            isDarkTheme 
                                ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        ]">
                            GitHub
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- GitHub Stats -->
        <div :class="[
            'rounded-lg p-6 text-center',
            isDarkTheme ? 'bg-gray-800' : 'bg-gray-50'
        ]">
            <h2 :class="['text-2xl font-bold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">GitHub Activity</h2>
            <div class="grid grid-cols-3 gap-4">
                <div>
                    <div class="text-2xl font-bold text-blue-600">50+</div>
                    <div :class="['text-sm', isDarkTheme ? 'text-gray-400' : 'text-gray-600']">Repositories</div>
                </div>
                <div>
                    <div class="text-2xl font-bold text-green-600">1000+</div>
                    <div :class="['text-sm', isDarkTheme ? 'text-gray-400' : 'text-gray-600']">Commits</div>
                </div>
                <div>
                    <div class="text-2xl font-bold text-purple-600">20+</div>
                    <div :class="['text-sm', isDarkTheme ? 'text-gray-400' : 'text-gray-600']">Stars</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
/* eslint-disable */
import { inject } from 'vue'

defineProps({
    goBack: {
        type: Function,
        required: true
    }
})

const isDarkTheme = inject('isDarkTheme')
</script>

<style scoped>
/* Add any specific styles for the ProjectsPanel here */
</style>