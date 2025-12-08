/* eslint-disable */
<template>
  <div class="map-container">
    <div ref="mapContainer" class="w-full h-full"></div>

    <!-- GitHub Link -->
    <a href="https://github.com/deniial00" target="_blank" rel="noopener" :class="[
      'absolute z-10 rounded-full shadow-lg p-2 transition',
      isMobile ? 'top-4 right-4' : 'bottom-4 left-4',
      isDarkTheme ? 'bg-gray-900 border border-gray-700 hover:bg-gray-800' : 'bg-white border border-gray-200 hover:bg-gray-100'
    ]" aria-label="View on GitHub">
      <svg class="w-6 h-6" :class="isDarkTheme ? 'text-white' : 'text-gray-800'" fill="currentColor"
        viewBox="0 0 24 24">
        <path
          d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.157-1.11-1.465-1.11-1.465-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.338 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .267.18.577.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
      </svg>
    </a>

    <!-- Navigation Tabs -->
    <NavigationTabs
      :active-tab="activeTab"
      @tab-selected="onTabSelected"
    />

    <!-- Mobile Bottom Sheet -->
    <CustomBottomSheet
      v-if="isMobile"
      v-model="showPanel"
      :initial-height="350"
      :max-height="650"
      @close="closeLandmark"
    >
      <component v-if="currentPanel" :is="currentPanel" :goBack="closeLandmark" />
    </CustomBottomSheet>

    <!-- Desktop Panel -->
    <DesktopPanel
      v-if="!isMobile"
      :visible="showPanel"
    >
      <component v-if="currentPanel" :is="currentPanel" :goBack="closeLandmark" />
    </DesktopPanel>
  </div>
</template>

<script>
import { ref, onUnmounted, inject, provide, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import maplibregl from 'maplibre-gl'
import NavigationTabs from '../components/NavigationTabs.vue'
import CustomBottomSheet from '../components/CustomBottomSheet.vue'
import DesktopPanel from '../components/DesktopPanel.vue'
import AboutPanel from '../components/panels/AboutPanel.vue'
import ExperiencePanel from '../components/panels/ExperiencePanel.vue'
import EducationPanel from '../components/panels/EducationPanel.vue'
import SkillsPanel from '../components/panels/SkillsPanel.vue'
import ProjectsPanel from '../components/panels/ProjectsPanel.vue'
import ContactPanel from '../components/panels/ContactPanel.vue'
export default {
  name: 'MapNavigation',
  components: {
    NavigationTabs,
    CustomBottomSheet,
    DesktopPanel,
    AboutPanel,
    ExperiencePanel,
    EducationPanel,
    SkillsPanel,
    ProjectsPanel,
    ContactPanel,
  },
  props: {
    panel: {
      type: String,
      default: null
    },
    id: String
  },
  setup(props) {
    const mapContainer = ref(null)
    const map = ref(null)
    const currentPanel = ref(null)
    const activeTab = ref(null)
    const showPanel = ref(false)
    const router = useRouter()

    const mapCenter = [16.37973, 48.19098]

    const isDarkTheme = inject('isDarkTheme')
    const isMobile = inject('isMobile')
    const toggleTheme = inject('toggleTheme')

    provide('currentPanel', currentPanel)

    // Define MapTiler styles for light and dark modes
    const getMapStyleId = (darkMode = false) => {
      return darkMode ? '0197ec0d-288f-7ee9-8087-3fa86231e214' : '0197ec0a-c047-758a-b063-9a6c416c1be5'
    }

    const isMapStyleLoading = ref(false)

    watch(isDarkTheme, (newValue = false) => {
      if (map.value && !isMapStyleLoading.value) {
        isMapStyleLoading.value = true
        
        // Markers will be automatically removed by setStyle, no need to manually remove
        markers.length = 0
        
        // Set new style
        map.value.setStyle(`https://api.maptiler.com/maps/${getMapStyleId(newValue)}/style.json?key=${process.env.VUE_APP_MAPTILER_API_KEY}`)
        
        // Wait for the complete style load before re-adding markers
        const handleStyleLoad = () => {
          isMapStyleLoading.value = false
          addMarkers()
          map.value.off('load', handleStyleLoad) // Remove listener to prevent memory leaks
        }
        
        map.value.on('load', handleStyleLoad)
      }
    })

    const landmarks = [
      {
        id: 'about',
        label: 'About me',
        icon: 'HomeIcon',
        route: '/about',
        coordinates: [16.33568, 48.18409]
      },
      {
        id: 'experience',
        label: 'Experience',
        icon: 'BriefcaseIcon',
        route: '/experience',
        coordinates: [16.36503, 48.24316]
      },
      {
        id: 'education',
        label: 'Education',
        icon: 'AcademicCapIcon',
        route: '/education',
        coordinates: [16.37736, 48.23923]
      },
      {
        id: 'projects',
        label: 'Projects',
        icon: 'FolderOpenIcon',
        route: '/projects',
        coordinates: [16.33568, 48.18409]
      }
    ]

    const markers = []

    const addMarkers = () => {
      // Only proceed if map is ready and not loading
      if (!map.value || isMapStyleLoading.value) {
        return
      }
      
      // Remove old markers safely
      markers.forEach(marker => {
        try {
          marker.remove()
        } catch (e) {
          console.warn('Error removing marker:', e)
        }
      })
      markers.length = 0
      
      // Add new markers for main navigation items
      landmarks.forEach(landmark => {
        try {
          const marker = new maplibregl.Marker({
            element: createCustomMarker(landmark)
          })
            .setLngLat(landmark.coordinates)
            .addTo(map.value)
          markers.push(marker)
        } catch (e) {
          console.warn('Error adding marker:', e)
        }
      })
    }

    onMounted(() => {
      map.value = new maplibregl.Map({
        container: mapContainer.value,
        style: `https://api.maptiler.com/maps/${getMapStyleId(isDarkTheme)}/style.json?key=${process.env.VUE_APP_MAPTILER_API_KEY}`,
        center: mapCenter,
        maxBounds: [
          [16.05, 48.00],
          [16.60, 48.45]
        ],
        zoom: 11,
        maxZoom: 16,
        minZoom: 11
      });

      map.value.on('load', () => {
        map.value.resize() // fix canvas height sometimes not set to 100%
        if (!isMapStyleLoading.value) {
          addMarkers()
        }
      })
    })


    const createCustomMarker = (landmark) => {
      const el = document.createElement('div')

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
      markerEl.addEventListener('click', () => onTabSelected(landmark))

      // Assemble the marker
      markerEl.appendChild(tooltip)
      el.appendChild(markerEl)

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
      }

      const pathData = iconPaths[iconName] || iconPaths['HomeIcon']

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('stroke-linecap', 'round')
      path.setAttribute('stroke-linejoin', 'round')
      path.setAttribute('d', pathData)

      svg.appendChild(path)
      return svg
    }

    const onTabSelected = (tab) => {
      activeTab.value = tab.id
      currentPanel.value = tab.id + 'Panel'
      showPanel.value = true
      
      // Find the landmark for map animation
      const landmark = landmarks.find(l => l.id === tab.id)
      if (landmark) {
        router.push(landmark.route)
        
        // Only animate map if it's ready and not loading
        if (map.value && !isMapStyleLoading.value && map.value.isStyleLoaded()) {
          try {
            map.value.flyTo({
              center: landmark.coordinates,
              zoom: 14,
              duration: 2000
            })
          } catch (e) {
            console.warn('Error during map flyTo:', e)
          }
        }
      }
    }

    const selectLandmark = (landmark) => {
      activeTab.value = landmark.id
      currentPanel.value = landmark.id + 'Panel'
      showPanel.value = true
      router.push(landmark.route)

      // Only animate map if it's ready and not loading
      if (map.value && !isMapStyleLoading.value && map.value.isStyleLoaded()) {
        try {
          map.value.flyTo({
            center: landmark.coordinates,
            zoom: 14,
            duration: 2000
          })
        } catch (e) {
          console.warn('Error during map flyTo:', e)
        }
      }
    }

    const closeLandmark = () => {
      activeTab.value = null
      currentPanel.value = null
      showPanel.value = false
      router.push('/')

      // Only animate map if it's ready and not loading
      if (map.value && !isMapStyleLoading.value && map.value.isStyleLoaded()) {
        try {
          map.value.flyTo({
            center: mapCenter,
            zoom: 11,
            duration: 2000
          })
        } catch (e) {
          console.warn('Error during map flyTo:', e)
        }
      }
    }

    onUnmounted(() => {
      if (map.value) {
        map.value.remove()
      }
    })

    // Update currentPanel based on props
    const updateCurrentPanel = () => {
      if (props.panel && map.value) {
        const landmark = landmarks.find(l => l.id === props.panel)
        if (landmark) {
          activeTab.value = props.panel
          currentPanel.value = props.panel + 'Panel'
          showPanel.value = true
          
          // Only animate map if it's ready and not loading
          if (map.value && !isMapStyleLoading.value && map.value.isStyleLoaded()) {
            try {
              map.value.flyTo({
                center: landmark.coordinates,
                zoom: 14,
                duration: 2000
              })
            } catch (e) {
              console.warn('Error during map flyTo:', e)
            }
          }
        }
      } else {
        activeTab.value = null
        currentPanel.value = null
        showPanel.value = false
      }
    }

    onMounted(() => {
      updateCurrentPanel()
    })

    return {
      mapContainer,
      landmarks,
      isDarkTheme,
      isMobile,
      activeTab,
      showPanel,
      currentPanel,
      onTabSelected,
      selectLandmark,
      closeLandmark,
      toggleTheme,
      updateCurrentPanel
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
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  border: 2px solid rgba(255, 255, 255, 0.8);
}

.theme-toggle-btn:hover {
  transform: scale(1.05);
}

.theme-toggle-btn.dark {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border: 2px solid rgba(148, 163, 184, 0.5);
}

.theme-toggle-btn:hover .sun-ray {
  height: 8px;
}
</style>