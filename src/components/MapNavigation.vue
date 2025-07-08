/* eslint-disable */
<template>
  <div class="map-container">
    <div ref="mapContainer" class="w-full h-full"></div>
    
    <!-- Theme Toggle -->
    <div class="absolute top-4 left-4 z-10">
      <button
        @click="toggleTheme"
        class="theme-toggle-btn"
        :class="{ 'dark': isDarkTheme }"
      >
        <!-- Sun Icon -->
        <div v-if="!isDarkTheme" class="sun-icon">
          <div class="sun-center"></div>
          <div class="sun-ray ray-1"></div>
          <div class="sun-ray ray-2"></div>
          <div class="sun-ray ray-3"></div>
          <div class="sun-ray ray-4"></div>
          <div class="sun-ray ray-5"></div>
          <div class="sun-ray ray-6"></div>
          <div class="sun-ray ray-7"></div>
          <div class="sun-ray ray-8"></div>
        </div>
        
        <!-- Moon Icon -->
        <div v-else class="moon-icon">
          <div class="moon-body"></div>
          <div class="moon-crater crater-1"></div>
          <div class="moon-crater crater-2"></div>
          <div class="moon-crater crater-3"></div>
        </div>
      </button>
    </div>
    
    
    <!-- Content Panel -->
    <div :class="['content-panel', { 'closed': !selectedLandmark }]">
      <div v-if="selectedLandmark" class="p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-2xl font-bold text-gray-900">{{ selectedLandmark.label }}</h2>
          <button
            @click="closeLandmark"
            class="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <XMarkIcon class="w-6 h-6 text-gray-600" />
          </button>
        </div>
        
        <router-view v-if="selectedLandmark" :landmark="selectedLandmark" />
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import maplibregl from 'maplibre-gl'
import {
  XMarkIcon
} from '@heroicons/vue/24/outline'

export default {
  name: 'MapNavigation',
  components: {
    XMarkIcon
  },
  setup() {
    const mapContainer = ref(null)
    const map = ref(null)
    const activeLandmark = ref(null)
    const selectedLandmark = ref(null)
    const router = useRouter()
    
    // Theme state management
    const isDarkTheme = ref(false)
    
    // Initialize theme from system preference
    const initializeTheme = () => {
      if (typeof window !== 'undefined') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        isDarkTheme.value = systemPrefersDark
      }
    }
    
    // Toggle theme function
    const toggleTheme = () => {
      isDarkTheme.value = !isDarkTheme.value
      if (map.value) {
        map.value.setStyle(getMapStyle(isDarkTheme.value))
      }
    }
    
    // Define MapTiler styles for light and dark modes
    const getMapStyle = (darkMode = false) => {
      if (darkMode) {
        // Dark mode MapTiler style
        return 'https://api.maptiler.com/maps/0197ec0d-288f-7ee9-8087-3fa86231e214/style.json?key=nuUo6QbxGBk9JhzcYHMC'
      } else {
        // Light mode MapTiler style
        return 'https://api.maptiler.com/maps/0197ec0a-c047-758a-b063-9a6c416c1be5/style.json?key=nuUo6QbxGBk9JhzcYHMC'
      }
    }
    
    const landmarks = [
      {
        id: 'home',
        label: 'Home',
        icon: 'HomeIcon',
        position: { x: 20, y: 50 },
        route: '/',
        coordinates: [13.4050, 52.5200]
      },
      {
        id: 'experience',
        label: 'Experience',
        icon: 'BriefcaseIcon',
        position: { x: 35, y: 30 },
        route: '/experience',
        coordinates: [13.4100, 52.5250]
      },
      {
        id: 'education',
        label: 'Education',
        icon: 'AcademicCapIcon',
        position: { x: 50, y: 40 },
        route: '/education',
        coordinates: [13.4150, 52.5180]
      },
      {
        id: 'skills',
        label: 'Skills',
        icon: 'WrenchScrewdriverIcon',
        position: { x: 65, y: 60 },
        route: '/skills',
        coordinates: [13.4200, 52.5220]
      },
      {
        id: 'projects',
        label: 'Projects',
        icon: 'FolderOpenIcon',
        position: { x: 80, y: 35 },
        route: '/projects',
        coordinates: [13.4250, 52.5280]
      },
      {
        id: 'contact',
        label: 'Contact',
        icon: 'PhoneIcon',
        position: { x: 85, y: 70 },
        route: '/contact',
        coordinates: [13.4300, 52.5150]
      }
    ]
    
    onMounted(() => {
      // Initialize theme
      initializeTheme()
      
      map.value = new maplibregl.Map({
        container: mapContainer.value,
        style: getMapStyle(isDarkTheme.value),
        center: [13.4050, 52.5200],
        zoom: 12,
        maxBounds: [
          [13.3500, 52.4800],
          [13.4800, 52.5600]
        ],
        maxZoom: 15,
        minZoom: 11
      })
      
      map.value.on('load', () => {
        landmarks.forEach(landmark => {
          new maplibregl.Marker({
            element: createCustomMarker(landmark)
          })
          .setLngLat(landmark.coordinates)
          .addTo(map.value)
        })
      })
    })
    
    const createCustomMarker = (landmark) => {
      const el = document.createElement('div')
      el.style.cssText = 'position: relative;'
      
      // Create the main marker element
      const markerEl = document.createElement('div')
      markerEl.style.cssText = `
        width: 48px;
        height: 48px;
        background-color: #2563eb;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        border: 4px solid white;
        cursor: pointer;
        transition: all 0.3s ease;
      `
      
      // Create the icon element
      const iconEl = document.createElement('div')
      iconEl.style.cssText = `
        width: 24px;
        height: 24px;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
      `
      
      // Create SVG icon based on landmark type
      const svgIcon = createSVGIcon(landmark.icon)
      iconEl.appendChild(svgIcon)
      markerEl.appendChild(iconEl)
      
      // Create hover tooltip
      const tooltip = document.createElement('div')
      tooltip.style.cssText = `
        position: absolute;
        top: -48px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #1f2937;
        color: white;
        padding: 4px 12px;
        border-radius: 6px;
        font-size: 14px;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease;
        z-index: 1000;
      `
      tooltip.textContent = landmark.label
      
      // Create tooltip arrow
      const arrow = document.createElement('div')
      arrow.style.cssText = `
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 4px solid transparent;
        border-right: 4px solid transparent;
        border-top: 4px solid #1f2937;
      `
      tooltip.appendChild(arrow)
      
      // Add hover events
      markerEl.addEventListener('mouseenter', () => {
        markerEl.style.transform = 'scale(1.1)'
        tooltip.style.opacity = '1'
      })
      
      markerEl.addEventListener('mouseleave', () => {
        markerEl.style.transform = 'scale(1)'
        tooltip.style.opacity = '0'
      })
      
      // Add click event
      markerEl.addEventListener('click', () => selectLandmark(landmark))
      
      // Assemble the marker
      el.appendChild(markerEl)
      el.appendChild(tooltip)
      
      return el
    }
    
    const createSVGIcon = (iconName) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.style.cssText = 'width: 24px; height: 24px;'
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 24 24')
      svg.setAttribute('stroke', 'currentColor')
      svg.setAttribute('stroke-width', '2')
      
      // Map icon types to SVG paths
      const iconPaths = {
        'HomeIcon': 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
        'BriefcaseIcon': 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z',
        'AcademicCapIcon': 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222',
        'WrenchScrewdriverIcon': 'M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z',
        'FolderOpenIcon': 'M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776',
        'PhoneIcon': 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z'
      }
      
      const pathData = iconPaths[iconName] || iconPaths['HomeIcon']
      
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('stroke-linecap', 'round')
      path.setAttribute('stroke-linejoin', 'round')
      path.setAttribute('d', pathData)
      
      svg.appendChild(path)
      return svg
    }
    
    const selectLandmark = (landmark) => {
      activeLandmark.value = landmark.id
      selectedLandmark.value = landmark
      router.push(landmark.route)
      
      if (map.value) {
        map.value.flyTo({
          center: landmark.coordinates,
          zoom: 14,
          duration: 2000
        })
      }
    }
    
    const closeLandmark = () => {
      activeLandmark.value = null
      selectedLandmark.value = null
      router.push('/')
      
      if (map.value) {
        map.value.flyTo({
          center: [13.4050, 52.5200],
          zoom: 12,
          duration: 2000
        })
      }
    }
    
    onUnmounted(() => {
      if (map.value) {
        map.value.remove()
      }
    })
    
    return {
      mapContainer,
      landmarks,
      activeLandmark,
      selectedLandmark,
      isDarkTheme,
      selectLandmark,
      closeLandmark,
      toggleTheme
    }
  }
}
</script>

<style scoped>
.map-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

:deep(.maplibregl-canvas) {
  outline: none;
}

:deep(.maplibregl-control-container) {
  display: none;
}

/* Theme Toggle Styles */
.theme-toggle-btn {
  @apply w-12 h-12 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center cursor-pointer;
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  border: 2px solid rgba(255, 255, 255, 0.8);
}

.theme-toggle-btn:hover {
  @apply shadow-xl transform scale-105;
}

.theme-toggle-btn.dark {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border: 2px solid rgba(148, 163, 184, 0.5);
}

/* Sun Icon Styles */
.sun-icon {
  @apply relative w-6 h-6 flex items-center justify-center;
}

.sun-center {
  @apply w-3 h-3 bg-white rounded-full shadow-sm;
}

.sun-ray {
  @apply absolute bg-white rounded-full transition-all duration-300;
  width: 1.5px;
  height: 6px;
}

.theme-toggle-btn:hover .sun-ray {
  height: 8px;
}

.ray-1 { transform: rotate(0deg) translateY(-8px); }
.ray-2 { transform: rotate(45deg) translateY(-8px); }
.ray-3 { transform: rotate(90deg) translateY(-8px); }
.ray-4 { transform: rotate(135deg) translateY(-8px); }
.ray-5 { transform: rotate(180deg) translateY(-8px); }
.ray-6 { transform: rotate(225deg) translateY(-8px); }
.ray-7 { transform: rotate(270deg) translateY(-8px); }
.ray-8 { transform: rotate(315deg) translateY(-8px); }

.theme-toggle-btn:hover .ray-1 { transform: rotate(0deg) translateY(-10px); }
.theme-toggle-btn:hover .ray-2 { transform: rotate(45deg) translateY(-10px); }
.theme-toggle-btn:hover .ray-3 { transform: rotate(90deg) translateY(-10px); }
.theme-toggle-btn:hover .ray-4 { transform: rotate(135deg) translateY(-10px); }
.theme-toggle-btn:hover .ray-5 { transform: rotate(180deg) translateY(-10px); }
.theme-toggle-btn:hover .ray-6 { transform: rotate(225deg) translateY(-10px); }
.theme-toggle-btn:hover .ray-7 { transform: rotate(270deg) translateY(-10px); }
.theme-toggle-btn:hover .ray-8 { transform: rotate(315deg) translateY(-10px); }

/* Moon Icon Styles */
.moon-icon {
  @apply relative w-6 h-6 flex items-center justify-center;
}

.moon-body {
  @apply w-5 h-5 bg-gray-200 rounded-full relative transition-all duration-300;
  box-shadow: inset -1px -1px 0 rgba(0, 0, 0, 0.1);
}

.theme-toggle-btn:hover .moon-body {
  @apply bg-gray-100;
  box-shadow: inset -1px -1px 0 rgba(0, 0, 0, 0.1), 
              0 0 8px rgba(229, 231, 235, 0.8);
}

.moon-crater {
  @apply absolute bg-gray-300 rounded-full transition-all duration-300;
}

.theme-toggle-btn:hover .moon-crater {
  @apply bg-gray-400;
}

.crater-1 {
  width: 3px;
  height: 3px;
  top: 4px;
  left: 6px;
}

.crater-2 {
  width: 2px;
  height: 2px;
  top: 8px;
  left: 4px;
}

.crater-3 {
  width: 1.5px;
  height: 1.5px;
  top: 6px;
  left: 10px;
}
</style>