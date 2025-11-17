// Rain Animation Engine
// Creates neon rain streaks with vertical motion and glow effects

interface RainDrop {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
}

export class RainEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private drops: RainDrop[] = [];
  private animationId: number | null = null;
  private isRunning = false;
  private dropCount = 150;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = context;
    this.resizeCanvas();
    this.initDrops();

    // Handle window resize
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.resizeCanvas();
    this.initDrops();
  };

  private resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private initDrops() {
    this.drops = [];
    for (let i = 0; i < this.dropCount; i++) {
      this.drops.push(this.createDrop());
    }
  }

  private createDrop(startFromTop = false): RainDrop {
    return {
      x: Math.random() * this.canvas.width,
      y: startFromTop ? -20 : Math.random() * this.canvas.height,
      speed: 8 + Math.random() * 12,
      length: 20 + Math.random() * 40,
      opacity: 0.3 + Math.random() * 0.5,
    };
  }

  private drawDrop(drop: RainDrop) {
    const gradient = this.ctx.createLinearGradient(
      drop.x,
      drop.y,
      drop.x,
      drop.y + drop.length
    );

    // Neon cyan gradient
    gradient.addColorStop(0, `rgba(0, 229, 255, 0)`);
    gradient.addColorStop(0.5, `rgba(0, 229, 255, ${drop.opacity})`);
    gradient.addColorStop(1, `rgba(0, 229, 255, 0)`);

    this.ctx.strokeStyle = gradient;
    this.ctx.lineWidth = 1.5;
    this.ctx.lineCap = 'round';

    // Add glow
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = 'rgba(0, 229, 255, 0.8)';

    this.ctx.beginPath();
    this.ctx.moveTo(drop.x, drop.y);
    this.ctx.lineTo(drop.x, drop.y + drop.length);
    this.ctx.stroke();

    // Reset shadow
    this.ctx.shadowBlur = 0;
  }

  private updateDrop(drop: RainDrop) {
    drop.y += drop.speed;

    // Reset drop when it goes off screen
    if (drop.y > this.canvas.height + drop.length) {
      Object.assign(drop, this.createDrop(true));
    }
  }

  private animate = () => {
    if (!this.isRunning) return;

    // Clear canvas with slight trail effect
    this.ctx.fillStyle = 'rgba(10, 14, 39, 0.1)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Update and draw all drops
    this.drops.forEach((drop) => {
      this.updateDrop(drop);
      this.drawDrop(drop);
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
