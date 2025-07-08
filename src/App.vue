<template>
  <MapNavigation />
</template>

<script>
import MapNavigation from './components/MapNavigation.vue'

export default {
  name: 'App',
  components: {
    MapNavigation
  }
}
</script>

<style>
#app {
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  height: 100vh;
  overflow: hidden;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
}
</style>
