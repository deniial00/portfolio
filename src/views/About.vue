<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">About Me</h1>
      <div class="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
        <span class="text-2xl font-bold text-white">DH</span>
      </div>
    </div>
    
    <div class="prose max-w-none">
      <p class="text-gray-700 leading-relaxed mb-4">
        I'm a passionate full-stack developer with expertise in modern web technologies. 
        My journey in software development began several years ago, and I've since worked 
        on diverse projects ranging from enterprise applications to innovative startups.
      </p>
      
      <p class="text-gray-700 leading-relaxed mb-4">
        I believe in writing clean, maintainable code and creating user experiences that 
        are both functional and delightful. My approach combines technical excellence with 
        a deep understanding of user needs and business requirements.
      </p>
      
      <p class="text-gray-700 leading-relaxed">
        When I'm not coding, you can find me exploring new technologies, contributing to 
        open-source projects, or sharing knowledge with the developer community.
      </p>
    </div>
    
    <div class="bg-gray-50 rounded-lg p-4">
      <h3 class="font-semibold text-gray-900 mb-2">What I Do</h3>
      <ul class="space-y-2 text-gray-700">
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

<script>
export default {
  name: 'About'
}
</script>