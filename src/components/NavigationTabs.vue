<template>
  <div :class="[
    'navigation-tabs fixed left-4 right-4',
    'mx-auto max-w-sm z-[9999]',
    'backdrop-blur-xl rounded-2xl',
    'border border-opacity-20',
    isDarkTheme ? 'bg-gray-900/90 border-gray-700' : 'bg-white/90 border-gray-200'
  ]" 
  style="bottom: 20px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);">
    <div class="flex items-center justify-around p-2">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="selectTab(tab)"
        :class="[
          'flex flex-col items-center justify-center',
          'px-3 py-2 rounded-xl transition-all duration-200',
          'min-w-0 flex-1',
          activeTab === tab.id
            ? isDarkTheme
              ? 'bg-gray-700 text-white'
              : 'bg-gray-100 text-gray-900'
            : isDarkTheme
              ? 'text-gray-400 hover:text-gray-200'
              : 'text-gray-600 hover:text-gray-900'
        ]"
        :aria-label="`Open ${tab.label}`"
      >
        <!-- Icon -->
        <div class="w-6 h-6 mb-1 flex items-center justify-center">
          <svg
            :class="[
              'w-5 h-5 transition-all duration-200',
              activeTab === tab.id ? 'scale-110' : 'scale-100'
            ]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              :d="tab.iconPath"
            />
          </svg>
        </div>
        
        <!-- Label -->
        <span :class="[
          'text-xs font-medium leading-tight text-center',
          'transition-all duration-200',
          activeTab === tab.id ? 'opacity-100' : 'opacity-75'
        ]">
          {{ tab.label }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
/* eslint-disable */
import { inject } from 'vue'

const isDarkTheme = inject('isDarkTheme')

defineProps({
  activeTab: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['tab-selected'])

const tabs = [
  {
    id: 'about',
    label: 'About me',
    iconPath: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
  },
  {
    id: 'education',
    label: 'Education',
    iconPath: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222'
  },
  {
    id: 'experience',
    label: 'Experience',
    iconPath: 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z'
  },
  {
    id: 'projects',
    label: 'Projects',
    iconPath: 'M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776'
  }
]

const selectTab = (tab) => {
  emit('tab-selected', tab)
}
</script>

<style scoped>
.navigation-tabs {
  /* iOS-style backdrop blur effect */
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
}

/* Hover effects for desktop */
@media (min-width: 768px) {
  .navigation-tabs button:hover {
    transform: translateY(-1px);
  }
}

/* Ensure text doesn't break */
.navigation-tabs button span {
  word-break: keep-all;
  overflow-wrap: normal;
}
</style>