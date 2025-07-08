<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Experience</h1>
      <p class="text-gray-600">My professional journey and key achievements</p>
    </div>
    
    <div class="space-y-6">
      <!-- Experience Item 1 -->
      <div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-xl font-semibold text-gray-900">Senior Full Stack Developer</h3>
            <p class="text-blue-600 font-medium">Tech Company Inc.</p>
          </div>
          <span class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">2022 - Present</span>
        </div>
        <ul class="space-y-2 text-gray-700">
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
      <div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-xl font-semibold text-gray-900">Full Stack Developer</h3>
            <p class="text-blue-600 font-medium">Startup Solutions</p>
          </div>
          <span class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">2020 - 2022</span>
        </div>
        <ul class="space-y-2 text-gray-700">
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
      <div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-xl font-semibold text-gray-900">Junior Developer</h3>
            <p class="text-blue-600 font-medium">Digital Agency</p>
          </div>
          <span class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">2019 - 2020</span>
        </div>
        <ul class="space-y-2 text-gray-700">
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
    
    <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-4 text-center">
      <p class="font-medium">📄 Download my full CV for more details</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Experience'
}
</script>