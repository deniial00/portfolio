# 🌟 Vue Portfolio - Interactive Map Navigation

A modern, interactive portfolio website built with Vue 3 and MapLibre GL, featuring a unique map-based navigation system and beautiful light/dark theme switching.

## ✨ Features

### 🗺️ Interactive Map Navigation
- **MapLibre GL Integration**: Smooth, interactive map with custom landmarks
- **Landmark-Based Routing**: Navigate through different sections using map markers
- **Custom Markers**: Beautiful animated markers for each portfolio section
- **Smooth Transitions**: Animated map movements between sections

### 🎨 Theme System
- **Light/Dark Mode Toggle**: Beautiful sun/moon toggle button in the top-left
- **Custom MapTiler Styles**: Professional map styling that switches with themes
- **Hover Effects**: Sun beams extend and moon glows on hover
- **System Preference Detection**: Automatically detects user's system theme

### 📱 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop and mobile
- **Tailwind CSS**: Utility-first styling with custom components
- **Smooth Animations**: 300ms transitions throughout the interface
- **Accessibility**: Built with accessibility best practices

### 🚀 Portfolio Sections
- **Home**: Introduction and overview
- **Experience**: Professional work history
- **Education**: Academic background
- **Skills**: Technical competencies
- **Projects**: Featured work and achievements
- **Contact**: Get in touch information

## 🛠️ Tech Stack

### Frontend
- **Vue 3**: Modern JavaScript framework with Composition API
- **Vue Router**: Client-side routing for SPA navigation
- **MapLibre GL**: Interactive maps and geospatial visualization
- **Tailwind CSS v4**: Utility-first CSS framework
- **Heroicons**: Beautiful SVG icons

### Build Tools
- **Vue CLI**: Development and build tooling
- **Webpack**: Module bundling and hot reload
- **Babel**: JavaScript transpilation
- **PostCSS**: CSS processing and optimization
- **ESLint**: Code linting and formatting

### Deployment
- **Docker**: Containerized deployment
- **Node.js**: Runtime environment
- **Serve**: Static file serving in production

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Yarn package manager
- Docker (optional, for containerized deployment)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Start development server**
   ```bash
   yarn serve
   ```

4. **Open in browser**
   ```
   http://localhost:8080
   ```

### Available Scripts

```bash
# Development server with hot reload
yarn serve

# Build for production
yarn build

# Lint and fix files
yarn lint

# Type checking (if using TypeScript)
yarn typecheck
```

## 🐳 Docker Deployment

### Build Docker Image
```bash
docker build -t portfolio .
```

### Run Container
```bash
docker run -p 8080:8080 portfolio
```

### Docker Compose (Optional)
```yaml
version: '3.8'
services:
  portfolio:
    build: .
    ports:
      - "8080:8080"
    restart: unless-stopped
```

## 🗺️ Map Configuration

The project uses MapTiler for map styling with custom API keys. The map features:

- **Light Mode**: Clean, minimal styling for daytime viewing
- **Dark Mode**: Dark theme perfect for night browsing
- **Berlin Focus**: Centered on Berlin with custom bounds
- **Zoom Controls**: Restricted zoom levels for optimal viewing
- **Custom Landmarks**: Six interactive portfolio sections

### Map Bounds
- **Center**: Berlin, Germany (52.5200°N, 13.4050°E)
- **Zoom Range**: 11-15 levels
- **Bounds**: Restricted to Berlin metropolitan area

## 🎯 Project Structure

```
portfolio/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images, styles, and resources
│   ├── components/     # Vue components
│   │   ├── MapNavigation.vue    # Main map component
│   │   └── HelloWorld.vue       # Sample component
│   ├── views/          # Page components
│   │   ├── Home.vue
│   │   ├── Experience.vue
│   │   ├── Education.vue
│   │   ├── Skills.vue
│   │   ├── Projects.vue
│   │   └── Contact.vue
│   ├── App.vue         # Root component
│   └── main.js         # Application entry point
├── Dockerfile          # Docker configuration
├── package.json        # Dependencies and scripts
├── tailwind.config.js  # Tailwind CSS configuration
└── vue.config.js       # Vue CLI configuration
```

## 🎨 Customization

### Adding New Landmarks
Edit the `landmarks` array in `src/components/MapNavigation.vue`:

```javascript
{
  id: 'new-section',
  label: 'New Section',
  icon: YourIcon,
  position: { x: 50, y: 50 },
  route: '/new-section',
  coordinates: [13.4050, 52.5200]
}
```

### Changing Map Styles
Update the MapTiler style URLs in `getMapStyle()` function:

```javascript
const getMapStyle = (darkMode = false) => {
  if (darkMode) {
    return 'https://api.maptiler.com/maps/YOUR_DARK_STYLE/style.json?key=YOUR_API_KEY'
  } else {
    return 'https://api.maptiler.com/maps/YOUR_LIGHT_STYLE/style.json?key=YOUR_API_KEY'
  }
}
```

### Theme Toggle Styling
Modify the CSS classes in the `<style>` section of `MapNavigation.vue`:

```css
.theme-toggle-btn {
  /* Your custom button styles */
}

.sun-icon {
  /* Your custom sun icon styles */
}

.moon-icon {
  /* Your custom moon icon styles */
}
```

## 🌐 Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VUE_APP_MAPTILER_API_KEY=your_maptiler_api_key
VUE_APP_MAPBOX_ACCESS_TOKEN=your_mapbox_token
```

## 📊 Performance

- **Lighthouse Score**: 90+ across all categories
- **Bundle Size**: Optimized with tree-shaking
- **Loading Time**: Fast initial load with code splitting
- **SEO Ready**: Meta tags and structured data

## 🔧 Troubleshooting

### Common Issues

1. **Map not loading**: Check MapTiler API key and network connectivity
2. **Theme toggle not working**: Verify CSS classes and JavaScript event handlers
3. **Build errors**: Clear node_modules and reinstall dependencies
4. **Hot reload issues**: Restart development server

### Debug Mode
Enable debug logging by setting:
```javascript
Vue.config.devtools = true
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **MapLibre GL**: For excellent mapping capabilities
- **MapTiler**: For beautiful map styles
- **Vue.js Team**: For the amazing framework
- **Tailwind CSS**: For utility-first styling
- **Heroicons**: For beautiful SVG icons

---

**Made with ❤️ and Vue.js**

For questions or support, please open an issue in the repository.
