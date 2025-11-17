// Snow Animation Engine
// Creates floating neon snowflakes with depth parallax

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  opacity: number;
  depth: number; // For parallax effect
}

export class SnowEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private flakes: Snowflake[] = [];
  private animationId: number | null = null;
  private isRunning = false;
  private flakeCount = 100;
  private wind = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = context;
    this.resizeCanvas();
    this.initFlakes();

    // Handle window resize
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.resizeCanvas();
    this.initFlakes();
  };

  private resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private initFlakes() {
    this.flakes = [];
    for (let i = 0; i < this.flakeCount; i++) {
      this.flakes.push(this.createFlake());
    }
  }

  private createFlake(startFromTop = false): Snowflake {
    const depth = Math.random();
    return {
      x: Math.random() * this.canvas.width,
      y: startFromTop ? -10 : Math.random() * this.canvas.height,
      radius: 1 + depth * 3,
      speed: 0.5 + depth * 2,
      drift: (Math.random() - 0.5) * 2,
      opacity: 0.3 + depth * 0.5,
      depth,
    };
  }

  private drawFlake(flake: Snowflake) {
    // Create radial gradient for glow effect
    const gradient = this.ctx.createRadialGradient(
      flake.x,
      flake.y,
      0,
      flake.x,
      flake.y,
      flake.radius * 3
    );

    gradient.addColorStop(0, `rgba(224, 242, 254, ${flake.opacity})`);
    gradient.addColorStop(0.5, `rgba(186, 230, 253, ${flake.opacity * 0.5})`);
    gradient.addColorStop(1, 'rgba(186, 230, 253, 0)');

    this.ctx.fillStyle = gradient;

    // Add glow
    this.ctx.shadowBlur = 8;
    this.ctx.shadowColor = `rgba(224, 242, 254, ${flake.opacity})`;

    this.ctx.beginPath();
    this.ctx.arc(flake.x, flake.y, flake.radius * 2, 0, Math.PI * 2);
    this.ctx.fill();

    // Draw core
    this.ctx.shadowBlur = 0;
    this.ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
    this.ctx.beginPath();
    this.ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private updateFlake(flake: Snowflake) {
    flake.y += flake.speed;
    flake.x += flake.drift + this.wind;

    // Gentle sine wave motion
    flake.x += Math.sin(flake.y * 0.01) * 0.5;

    // Wrap around horizontally
    if (flake.x > this.canvas.width + 10) {
      flake.x = -10;
    } else if (flake.x < -10) {
      flake.x = this.canvas.width + 10;
    }

    // Reset flake when it goes off screen
    if (flake.y > this.canvas.height + 10) {
      Object.assign(flake, this.createFlake(true));
    }
  }

  private animate = () => {
    if (!this.isRunning) return;

    // Clear canvas with fade effect
    this.ctx.fillStyle = 'rgba(10, 14, 39, 0.05)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Update wind for natural movement
    this.wind = Math.sin(Date.now() * 0.0005) * 0.5;

    // Sort by depth for proper layering
    this.flakes.sort((a, b) => a.depth - b.depth);

    // Update and draw all flakes
    this.flakes.forEach((flake) => {
      this.updateFlake(flake);
      this.drawFlake(flake);
    });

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
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  public destroy() {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
  }
}
