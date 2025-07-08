<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Contact</h1>
      <p class="text-gray-600">Let's connect and discuss opportunities</p>
    </div>
    
    <!-- Contact Form -->
    <div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">Send me a message</h2>
      <form @submit.prevent="submitForm" class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            type="text"
            id="name"
            v-model="form.name"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your name"
          />
        </div>
        
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            id="email"
            v-model="form.email"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="your@email.com"
          />
        </div>
        
        <div>
          <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">Subject</label>
          <input
            type="text"
            id="subject"
            v-model="form.subject"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Project inquiry"
          />
        </div>
        
        <div>
          <label for="message" class="block text-sm font-medium text-gray-700 mb-2">Message</label>
          <textarea
            id="message"
            v-model="form.message"
            required
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tell me about your project..."
          ></textarea>
        </div>
        
        <button
          type="submit"
          class="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          Send Message
        </button>
      </form>
    </div>
    
    <!-- Contact Info -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div class="flex items-center mb-2">
          <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
            <span class="text-white text-sm">📧</span>
          </div>
          <h3 class="font-semibold text-blue-900">Email</h3>
        </div>
        <p class="text-blue-700">daniel.hofbauer@email.com</p>
      </div>
      
      <div class="bg-green-50 border border-green-200 rounded-lg p-4">
        <div class="flex items-center mb-2">
          <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
            <span class="text-white text-sm">💼</span>
          </div>
          <h3 class="font-semibold text-green-900">LinkedIn</h3>
        </div>
        <p class="text-green-700">linkedin.com/in/danielhofbauer</p>
      </div>
      
      <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div class="flex items-center mb-2">
          <div class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3">
            <span class="text-white text-sm">🐙</span>
          </div>
          <h3 class="font-semibold text-purple-900">GitHub</h3>
        </div>
        <p class="text-purple-700">github.com/danielhofbauer</p>
      </div>
      
      <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div class="flex items-center mb-2">
          <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
            <span class="text-white text-sm">📱</span>
          </div>
          <h3 class="font-semibold text-yellow-900">Phone</h3>
        </div>
        <p class="text-yellow-700">+43 123 456 789</p>
      </div>
    </div>
    
    <!-- Download CV -->
    <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6 text-center">
      <h2 class="text-xl font-bold mb-2">Download my CV</h2>
      <p class="mb-4">Get the full overview of my experience and qualifications</p>
      <button class="px-6 py-2 bg-white text-blue-600 rounded-md hover:bg-gray-100 transition-colors font-medium">
        Download PDF
      </button>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'Contact',
  setup() {
    const form = ref({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
    
    const submitForm = () => {
      console.log('Form submitted:', form.value)
      alert('Thank you for your message! I will get back to you soon.')
      
      form.value = {
        name: '',
        email: '',
        subject: '',
        message: ''
      }
    }
    
    return {
      form,
      submitForm
    }
  }
}
</script>