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
                <h1 :class="['text-3xl font-bold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">Contact</h1>
                <p :class="isDarkTheme ? 'text-gray-300' : 'text-gray-600'">Let's connect and discuss opportunities</p>
            </div>

            <!-- Contact Form -->
            <div :class="['border rounded-lg p-6 shadow-sm', isDarkTheme ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200']">
                <h2 :class="['text-xl font-semibold mb-4', isDarkTheme ? 'text-white' : 'text-gray-900']">Send me a message</h2>
                <form @submit.prevent="submitForm" class="space-y-4">
                    <div>
                        <label for="name" :class="['block text-sm font-medium mb-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">Name</label>
                        <input type="text" id="name" v-model="form.name" required
                            :class="['w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500', isDarkTheme ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500']"
                            placeholder="Your name" />
                    </div>

                    <div>
                        <label for="email" :class="['block text-sm font-medium mb-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">Email</label>
                        <input type="email" id="email" v-model="form.email" required
                            :class="['w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500', isDarkTheme ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500']"
                            placeholder="your@email.com" />
                    </div>

                    <div>
                        <label for="subject" :class="['block text-sm font-medium mb-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">Subject</label>
                        <input type="text" id="subject" v-model="form.subject" required
                            :class="['w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500', isDarkTheme ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500']"
                            placeholder="Project inquiry" />
                    </div>

                    <div>
                        <label for="message" :class="['block text-sm font-medium mb-2', isDarkTheme ? 'text-gray-300' : 'text-gray-700']">Message</label>
                        <textarea id="message" v-model="form.message" required rows="4"
                            :class="['w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500', isDarkTheme ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500']"
                            placeholder="Tell me about your project..."></textarea>
                    </div>

                    <button type="submit"
                        class="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
                        Send Message
                    </button>
                </form>
            </div>

            <!-- Contact Info -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200']">
                    <div class="flex items-center mb-2">
                        <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                            <span class="text-white text-sm">📧</span>
                        </div>
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-blue-300' : 'text-blue-900']">Email</h3>
                    </div>
                    <p :class="isDarkTheme ? 'text-blue-400' : 'text-blue-700'">daniel.hofbauer@email.com</p>
                </div>

                <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200']">
                    <div class="flex items-center mb-2">
                        <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                            <span class="text-white text-sm">💼</span>
                        </div>
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-green-300' : 'text-green-900']">LinkedIn</h3>
                    </div>
                    <p :class="isDarkTheme ? 'text-green-400' : 'text-green-700'">linkedin.com/in/danielhofbauer</p>
                </div>

                <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-purple-900/20 border-purple-700' : 'bg-purple-50 border-purple-200']">
                    <div class="flex items-center mb-2">
                        <div class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3">
                            <span class="text-white text-sm">🐙</span>
                        </div>
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-purple-300' : 'text-purple-900']">GitHub</h3>
                    </div>
                    <p :class="isDarkTheme ? 'text-purple-400' : 'text-purple-700'">github.com/danielhofbauer</p>
                </div>

                <div :class="['border rounded-lg p-4', isDarkTheme ? 'bg-yellow-900/20 border-yellow-700' : 'bg-yellow-50 border-yellow-200']">
                    <div class="flex items-center mb-2">
                        <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                            <span class="text-white text-sm">📱</span>
                        </div>
                        <h3 :class="['font-semibold', isDarkTheme ? 'text-yellow-300' : 'text-yellow-900']">Phone</h3>
                    </div>
                    <p :class="isDarkTheme ? 'text-yellow-400' : 'text-yellow-700'">+43 123 456 789</p>
                </div>
            </div>

            <!-- Download CV -->
            <div :class="['rounded-lg p-6 text-center', isDarkTheme ? 'bg-gradient-to-r from-blue-600 to-purple-700' : 'bg-gradient-to-r from-blue-500 to-purple-600', 'text-white']">
                <h2 class="text-xl font-bold mb-2">Download my CV</h2>
                <p class="mb-4">Get the full overview of my experience and qualifications</p>
                <button
                    :class="['px-6 py-2 rounded-md transition-colors font-medium', isDarkTheme ? 'bg-white text-blue-600 hover:bg-gray-200' : 'bg-white text-blue-600 hover:bg-gray-100']">
                    Download PDF
                </button>
            </div>
    </div>
</template>

<script setup>
import { ref, inject, defineProps } from 'vue'

defineProps({
  goBack: {
    type: Function,
    required: true
  }
})

const isDarkTheme = inject('isDarkTheme')

const form = ref({
    name: '',
    email: '',
    subject: '',
    message: ''
})

const submitForm = () => {
    // Handle form submission - could integrate with email service
    console.log('Form submitted:', form.value)
    // Reset form
    form.value = {
        name: '',
        email: '',
        subject: '',
        message: ''
    }
    alert('Message sent! Thank you for your inquiry.')
}
</script>

<style scoped>
/* Add any specific styles for the ContactPanel here */
</style>