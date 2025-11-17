# 🌈 Hello Weather Neon

A stunning **cyberpunk-themed weather application** featuring real-time animated backgrounds, weather-reactive particle effects, and immersive ambient audio. Built with React, TypeScript, TailwindCSS, Framer Motion, and Canvas.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![React](https://img.shields.io/badge/React-18.x-61dafb)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff)

## ✨ Features

### 🎨 Neon Cyberpunk UI
- **Glass-morphism cards** with neon glow effects
- **Animated gradients** and pulsing neon text
- **Responsive design** for desktop and mobile
- **Smooth transitions** with Framer Motion

### 🌦️ Real-Time Weather
- **Auto-location detection** using browser geolocation
- **City search** with geocoding support
- **Live weather data** from Open-Meteo API (no API key required)
- **Weather conditions:** Clear, Cloudy, Fog, Rain, Snow, Thunder, Severe Storms

### 🎬 Dynamic Canvas Animations
Weather-reactive particle systems:
- **Rain Engine:** Neon rain streaks with glow effects
- **Snow Engine:** Floating snowflakes with depth parallax
- **Cloud Engine:** Drifting translucent cloud formations
- **Lightning Engine:** Dramatic lightning bolts with screen flashes

### 🔊 Ambient Audio System
- **Weather-reactive soundscapes** using Web Audio API
- **Seamless crossfade transitions** between conditions
- **Master mute toggle** with smooth volume ramping
- **Looping audio** for continuous ambience

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser with Web Audio API support

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/neon-weather.git
cd neon-weather

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
neon-weather/
├── public/
│   └── audio/
│       └── loops/              # Audio loop files (.ogg)
├── src/
│   ├── animations/             # Canvas animation engines
│   │   ├── RainEngine.ts
│   │   ├── SnowEngine.ts
│   │   ├── CloudEngine.ts
│   │   ├── LightningEngine.ts
│   │   └── WeatherAnimator.ts
│   ├── components/             # React components
│   │   ├── AudioToggle.tsx
│   │   ├── CitySearch.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── NeonCard.tsx
│   │   └── WeatherDisplay.tsx
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAudio.ts
│   │   ├── useGeolocation.ts
│   │   └── useWeather.ts
│   ├── utils/                  # Utility functions
│   │   ├── fetchLocation.ts
│   │   ├── fetchWeather.ts
│   │   └── weatherMap.ts
│   ├── App.tsx                 # Main app component
│   ├── index.css               # Global styles
│   └── main.tsx                # Entry point
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite configuration
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize neon colors:

```javascript
colors: {
  'neon-blue': '#3B82F6',
  'neon-purple': '#8B5CF6',
  'neon-magenta': '#EC4899',
  'neon-cyan': '#00E5FF',
}
```

### Animations
Each animation engine can be customized:

```typescript
// src/animations/RainEngine.ts
private dropCount = 150;  // Number of rain drops
private speed = 8 + Math.random() * 12;  // Rain speed
```

### Weather Mapping
Add or modify weather conditions in `src/utils/weatherMap.ts`:

```typescript
export const weatherCodeMap: Record<number, WeatherCondition> = {
  0: 'clear',
  1: 'partly_cloudy',
  // Add more mappings...
}
```

## 🔊 Adding Audio

1. Place `.ogg` audio loop files in `public/audio/loops/`:
   - `clear.ogg` - Soft synth pad
   - `wind.ogg` - Wind ambience
   - `rain.ogg` - Rain loop
   - `thunder.ogg` - Thunder and heavy rain

2. See `public/audio/loops/README.md` for detailed instructions

3. Free audio resources:
   - [Freesound.org](https://freesound.org/)
   - [OpenGameArt.org](https://opengameart.org/)
   - [Zapsplat.com](https://www.zapsplat.com/)

## 🛠️ Technology Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling:** TailwindCSS 4
- **Animations:** Framer Motion
- **Canvas:** HTML5 Canvas API
- **Audio:** Web Audio API
- **Weather API:** Open-Meteo (free, no key required)
- **Geocoding:** Open-Meteo Geocoding API

## 🌐 API Information

### Weather API
- **Provider:** [Open-Meteo](https://open-meteo.com/)
- **Endpoint:** `https://api.open-meteo.com/v1/forecast`
- **Features:** Current weather, temperature, wind speed, weather codes
- **Rate Limits:** Free tier, no API key required
- **Documentation:** https://open-meteo.com/en/docs

### Geocoding API
- **Provider:** Open-Meteo Geocoding
- **Endpoint:** `https://geocoding-api.open-meteo.com/v1/search`
- **Features:** City search, coordinates lookup
- **Documentation:** https://open-meteo.com/en/docs/geocoding-api

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

**Required APIs:**
- Geolocation API
- Canvas API
- Web Audio API
- Fetch API

## 🐛 Troubleshooting

### Location Not Working
- Ensure browser has location permissions enabled
- Use HTTPS (required for geolocation)
- Fallback to manual city search if blocked

### Audio Not Playing
- Check browser console for errors
- Verify audio files exist in `public/audio/loops/`
- Ensure files are named correctly (.ogg format)
- Check browser audio autoplay policies

### Animations Laggy
- Reduce particle counts in animation engines
- Close other browser tabs
- Check GPU acceleration is enabled

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Icons and inspiration from cyberpunk aesthetics
- Community contributors and testers

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ⚡ and neon dreams**
