# 🤖 Claude Code Guide for Hello Weather Neon

This guide helps you use **Claude Code** to iterate, extend, and customize the Hello Weather Neon application.

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Common Tasks](#common-tasks)
- [Extending the App](#extending-the-app)
- [Debugging](#debugging)
- [Best Practices](#best-practices)

## 🚀 Quick Start

### Initial Setup

```bash
# Clone and setup
git clone <your-repo-url>
cd neon-weather
npm install

# Start development
npm run dev
```

### Opening in Claude Code

1. Open Claude Code in your terminal or IDE
2. Navigate to the project directory
3. Claude Code can now read and modify files

Example prompt:
```
Can you add a new weather condition for "hail"
with a custom animation?
```

## 📁 Project Structure

### Key Directories

```
src/
├── animations/       # Canvas-based particle effects
├── components/       # React UI components
├── hooks/           # Custom React hooks for logic
├── utils/           # Helper functions and API calls
```

### Important Files

- **`App.tsx`** - Main application logic and layout
- **`index.css`** - Global styles and Tailwind directives
- **`tailwind.config.js`** - Theme customization
- **`weatherMap.ts`** - Weather code to condition mapping

## 🛠️ Common Tasks

### 1. Adding a New Weather Condition

**Prompt for Claude:**
```
Add a new weather condition called "foggy" with weather codes
45 and 48. Create a fog particle effect that shows slow-moving
gray particles.
```

**Files to modify:**
- `src/utils/weatherMap.ts` - Add condition mapping
- `src/animations/FogEngine.ts` - Create new animation
- `src/animations/WeatherAnimator.ts` - Integrate new engine

### 2. Customizing Neon Colors

**Prompt for Claude:**
```
Change the primary neon color from cyan to green (#00FF41)
throughout the application.
```

**Files to modify:**
- `tailwind.config.js` - Update color definitions
- `src/index.css` - Update custom CSS classes
- Components using neon colors

### 3. Adding New Animation Effects

**Prompt for Claude:**
```
Create a new "Stars" animation engine for clear night weather
with twinkling stars.
```

**Steps:**
1. Create `src/animations/StarsEngine.ts`
2. Implement canvas drawing logic
3. Add to `WeatherAnimator.ts`
4. Update weather mapping if needed

### 4. Improving Performance

**Prompt for Claude:**
```
Optimize the rain animation to use fewer particles on mobile
devices. Detect screen size and adjust particle count accordingly.
```

**Files to modify:**
- `src/animations/RainEngine.ts`
- Add responsive particle count logic

### 5. Adding New Audio Loops

**Prompt for Claude:**
```
Add support for a new "ocean" audio loop for coastal weather
conditions.
```

**Steps:**
1. Add audio file to `public/audio/loops/ocean.ogg`
2. Update `weatherMap.ts` with new audio reference
3. Test audio playback

## 🎨 Extending the App

### Adding a Weather Detail Panel

**Example Prompt:**
```
Create a new component called "WeatherDetails" that shows:
- Humidity percentage
- UV index
- Sunrise/sunset times
- Visibility

Style it with the neon cyberpunk theme to match existing components.
```

### Creating Custom Animations

**Animation Engine Template:**

```typescript
// src/animations/CustomEngine.ts
export class CustomEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private animationId: number | null = null;
  private isRunning = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.resizeCanvas();
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.resizeCanvas();
  };

  private resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private animate = () => {
    if (!this.isRunning) return;

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw your animation here

    this.animationId = requestAnimationFrame(this.animate);
  };

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.animate();
  }

  public stop() {
    this.isRunning = false;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  public destroy() {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
  }
}
```

### Adding More API Data

**Example Prompt:**
```
Extend the weather API integration to fetch and display:
- 7-day forecast
- Hourly temperature graph
- Weather alerts

Update the UI to show this data in neon-styled cards.
```

**Files to modify:**
- `src/utils/fetchWeather.ts` - Add new API calls
- `src/hooks/useWeather.ts` - Update hook
- Create new components for displaying data

## 🐛 Debugging

### Common Issues

#### Animation Not Showing

**Prompt for Claude:**
```
The rain animation isn't displaying. Can you check:
1. Canvas element is properly referenced
2. Animation engine is started in WeatherAnimator
3. Weather condition mapping is correct
```

#### Audio Not Playing

**Prompt for Claude:**
```
Audio isn't playing when weather changes. Debug:
1. Check if audio files exist in public/audio/loops/
2. Verify audio file paths in useAudio hook
3. Check browser console for Web Audio API errors
4. Ensure user interaction has occurred (autoplay policy)
```

#### TypeScript Errors

**Prompt for Claude:**
```
I'm getting TypeScript errors in WeatherDisplay.tsx.
Can you fix the type definitions for the weather prop?
```

### Performance Debugging

**Prompt for Claude:**
```
The app is running slowly on mobile. Can you:
1. Profile which animation is using most resources
2. Reduce particle counts for mobile devices
3. Add FPS monitoring to detect bottlenecks
```

## 💡 Best Practices

### Working with Claude Code

#### Good Prompts

✅ **Specific and actionable:**
```
Add a toggle button to switch between Celsius and Fahrenheit.
Update the temperature display in WeatherDisplay.tsx.
```

✅ **Include context:**
```
I want to add wind direction arrows to the weather display.
Use the existing neon styling and animate the arrows based
on wind direction data from the API.
```

✅ **Request explanations:**
```
Can you explain how the WeatherAnimator decides which
animations to start for different conditions? Then help
me add a new condition.
```

#### Less Effective Prompts

❌ Too vague:
```
Make it better
```

❌ Multiple unrelated tasks:
```
Add forecast, change colors, fix bugs, and add analytics
```

### Code Organization

- **Keep animation engines separate** - One file per effect
- **Use TypeScript strictly** - Define all interfaces
- **Follow naming conventions** - PascalCase for components, camelCase for functions
- **Comment complex logic** - Especially in animation calculations

### Testing Changes

```bash
# Always test after modifications
npm run dev

# Check for TypeScript errors
npm run build

# Test on mobile view
# Use browser DevTools responsive mode
```

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-animation

# Commit incrementally
git add src/animations/NewEngine.ts
git commit -m "Add new weather animation engine"

# Push and create PR
git push origin feature/new-animation
```

## 🎯 Example Workflows

### Workflow 1: Adding a New Weather Type

1. **Define the condition**
   ```
   Claude, add "dust storm" as a weather condition with
   codes 30-35 in weatherMap.ts
   ```

2. **Create animation**
   ```
   Create a DustStormEngine with swirling brown particles
   ```

3. **Add audio**
   ```
   Update the audio mapping to use "wind.ogg" for dust storms
   ```

4. **Test**
   ```bash
   npm run dev
   # Manually set weather code to 30 for testing
   ```

### Workflow 2: Redesigning UI Component

1. **Describe changes**
   ```
   Redesign the CitySearch component to have:
   - Autocomplete suggestions
   - Recent searches list
   - Animated search icon
   ```

2. **Implement features**
   ```
   Add state management for search history
   Use Framer Motion for search icon animation
   ```

3. **Style consistently**
   ```
   Ensure all new elements use neon-cyan color and glass-morphism
   ```

### Workflow 3: Performance Optimization

1. **Identify bottleneck**
   ```
   Profile the rain animation and tell me which operations
   are most expensive
   ```

2. **Optimize**
   ```
   Reduce canvas redraws by using requestAnimationFrame
   more efficiently. Implement object pooling for particles.
   ```

3. **Measure improvement**
   ```
   Add FPS counter to verify performance improvement
   ```

## 🔄 Iterative Development

### Making Changes Safely

1. **Start small** - Change one component at a time
2. **Test frequently** - Run `npm run dev` after each change
3. **Use git** - Commit working states
4. **Ask Claude** - Request code reviews and suggestions

### Example Iteration

```
Iteration 1: "Add basic temperature toggle between C and F"
Iteration 2: "Animate the temperature change transition"
Iteration 3: "Save user preference to localStorage"
Iteration 4: "Add a settings panel for all preferences"
```

## 📚 Resources

### Documentation
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

### Open-Meteo API
- [Weather API Docs](https://open-meteo.com/en/docs)
- [Geocoding API Docs](https://open-meteo.com/en/docs/geocoding-api)

## 🎓 Learning Exercises

Try these prompts with Claude to learn the codebase:

1. **Understanding Architecture:**
   ```
   Explain how weather data flows from the API through
   hooks and components to the UI
   ```

2. **Exploring Animations:**
   ```
   Walk me through how the RainEngine creates and
   animates rain drops on the canvas
   ```

3. **Styling System:**
   ```
   Show me all the places where neon-cyan color is used
   and how to change it globally
   ```

4. **State Management:**
   ```
   Explain how the app manages state for weather data,
   location, and audio playback
   ```

## 🚀 Advanced Customization

### Adding a New API

**Prompt:**
```
Integrate a secondary weather API (OpenWeatherMap) as a
fallback when Open-Meteo fails. Add error handling and
automatic retry logic.
```

### Creating a Settings System

**Prompt:**
```
Create a settings panel that allows users to:
- Toggle animations on/off
- Adjust particle density
- Change color theme (cyan, purple, green)
- Set temperature units
- Enable/disable audio

Save preferences to localStorage.
```

### Building a Mobile App

**Prompt:**
```
Help me convert this to a React Native app for iOS and
Android. What changes are needed for:
- Canvas animations
- Web Audio API
- Geolocation
- Styling
```

---

**Happy Coding with Claude! 🎨⚡**

For more help, ask Claude:
```
Can you help me understand [specific feature] better?
```

or

```
I want to add [new feature], what's the best approach?
```
