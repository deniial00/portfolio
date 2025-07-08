<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Education</h1>
      <p class="text-gray-600">My academic background and continuous learning</p>
    </div>
    
    <div class="space-y-6">
      <!-- Education Item 1 -->
      <div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-xl font-semibold text-gray-900">Master of Science in Computer Science</h3>
            <p class="text-blue-600 font-medium">Technical University</p>
          </div>
          <span class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">2017 - 2019</span>
        </div>
        <div class="text-gray-700">
          <p class="mb-2">Specialized in software engineering and distributed systems</p>
          <p class="text-sm">Thesis: "Scalable Microservices Architecture for Modern Web Applications"</p>
        </div>
      </div>
      
      <!-- Education Item 2 -->
      <div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-xl font-semibold text-gray-900">Bachelor of Science in Information Technology</h3>
            <p class="text-blue-600 font-medium">University of Applied Sciences</p>
          </div>
          <span class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">2014 - 2017</span>
        </div>
        <div class="text-gray-700">
          <p class="mb-2">Focus on web development and database management</p>
          <p class="text-sm">Graduated with honors (GPA: 3.8/4.0)</p>
        </div>
      </div>
    </div>
    
    <!-- Certifications -->
    <div>
      <h2 class="text-2xl font-bold text-gray-900 mb-4">Certifications</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 class="font-semibold text-green-900">AWS Certified Developer</h3>
          <p class="text-sm text-green-700">Amazon Web Services</p>
          <p class="text-xs text-green-600 mt-2">Valid until 2025</p>
        </div>
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 class="font-semibold text-blue-900">Vue.js Certification</h3>
          <p class="text-sm text-blue-700">Vue School</p>
          <p class="text-xs text-blue-600 mt-2">Completed 2023</p>
        </div>
        <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h3 class="font-semibold text-purple-900">MongoDB Developer</h3>
          <p class="text-sm text-purple-700">MongoDB University</p>
          <p class="text-xs text-purple-600 mt-2">Completed 2023</p>
        </div>
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 class="font-semibold text-yellow-900">Docker Certified</h3>
          <p class="text-sm text-yellow-700">Docker Inc.</p>
          <p class="text-xs text-yellow-600 mt-2">Completed 2022</p>
        </div>
      </div>
    </div>
    
    <!-- Continuous Learning -->
    <div class="bg-gray-50 rounded-lg p-4">
      <h3 class="font-semibold text-gray-900 mb-2">Continuous Learning</h3>
      <p class="text-gray-700 text-sm">
        I believe in lifelong learning and regularly take online courses, attend tech conferences, 
        and participate in coding workshops to stay current with industry trends and technologies.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Education'
}
</script>