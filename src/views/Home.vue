<template>
  <div class="space-y-6">
    <!-- Hero Section -->
    <div class="text-center">
      <div class="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
        <span class="text-4xl font-bold text-white">DH</span>
      </div>
      <h1 class="text-4xl font-bold text-gray-900 mb-2">Daniel Hofbauer</h1>
      <p class="text-xl text-gray-600 mb-6">Full Stack Developer</p>
      <div class="bg-gray-50 rounded-lg p-4 text-gray-700">
        <p class="leading-relaxed">
          Welcome to my interactive portfolio! Navigate through the map to explore my 
          professional journey, skills, and projects. Each landmark represents a different 
          aspect of my career and expertise.
        </p>
      </div>
    </div>
    
    <!-- Quick Stats -->
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-blue-50 rounded-lg p-4 text-center">
        <div class="text-2xl font-bold text-blue-600">5+</div>
        <div class="text-sm text-gray-600">Years Experience</div>
      </div>
      <div class="bg-green-50 rounded-lg p-4 text-center">
        <div class="text-2xl font-bold text-green-600">20+</div>
        <div class="text-sm text-gray-600">Projects Completed</div>
      </div>
    </div>
    
    <!-- Navigation Hint -->
    <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-4 text-center">
      <p class="font-medium">🗺️ Click on the landmarks to explore my portfolio</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>