// Weather Animator
// Orchestrates all animation engines based on weather conditions

import { RainEngine } from './RainEngine';
import { SnowEngine } from './SnowEngine';
import { CloudEngine } from './CloudEngine';
import { LightningEngine } from './LightningEngine';
import type { WeatherCondition } from '../utils/weatherMap';

type AnimationEngine = RainEngine | SnowEngine | CloudEngine | LightningEngine;

export class WeatherAnimator {
  private canvas: HTMLCanvasElement;
  private currentEngines: AnimationEngine[] = [];
  private currentCondition: WeatherCondition | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  /**
   * Set weather condition and start appropriate animations
   */
  public setWeather(condition: WeatherCondition) {
    // Don't restart if same condition
    if (this.currentCondition === condition) return;

    // Stop current animations
    this.stopAll();

    this.currentCondition = condition;

    // Start new animations based on condition
    switch (condition) {
      case 'clear':
        // No particle effects for clear weather
        // Could add subtle ambient particles or stars
        break;

      case 'partly_cloudy':
        this.startEngine(new CloudEngine(this.canvas));
        break;

      case 'fog':
        this.startEngine(new CloudEngine(this.canvas));
        // Denser, slower clouds for fog effect
        break;

      case 'rain':
        this.startEngine(new RainEngine(this.canvas));
        this.startEngine(new CloudEngine(this.canvas));
        break;

      case 'snow':
        this.startEngine(new SnowEngine(this.canvas));
        break;

      case 'thunder':
        this.startEngine(new RainEngine(this.canvas));
        this.startEngine(new LightningEngine(this.canvas));
        this.startEngine(new CloudEngine(this.canvas));
        break;

      case 'severe_thunder':
        this.startEngine(new RainEngine(this.canvas));
        this.startEngine(new LightningEngine(this.canvas));
        this.startEngine(new CloudEngine(this.canvas));
        break;

      default:
        console.warn(`Unknown weather condition: ${condition}`);
    }
  }

  /**
   * Start an animation engine
   */
  private startEngine(engine: AnimationEngine) {
    engine.start();
    this.currentEngines.push(engine);
  }

  /**
   * Stop all running animations
   */
  public stopAll() {
    this.currentEngines.forEach((engine) => {
      engine.stop();
      engine.destroy();
    });
    this.currentEngines = [];
  }

  /**
   * Get current weather condition
   */
  public getCurrentCondition(): WeatherCondition | null {
    return this.currentCondition;
  }

  /**
   * Check if animator is running
   */
  public isRunning(): boolean {
    return this.currentEngines.length > 0;
  }

  /**
   * Cleanup and destroy animator
   */
  public destroy() {
    this.stopAll();
    this.currentCondition = null;
  }
}
