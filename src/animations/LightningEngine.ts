// Lightning Animation Engine
// Creates dramatic lightning flashes with branching bolts

interface LightningBolt {
  segments: { x: number; y: number }[];
  opacity: number;
  lifetime: number;
  maxLifetime: number;
  thickness: number;
}

export class LightningEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bolts: LightningBolt[] = [];
  private animationId: number | null = null;
  private isRunning = false;
  private nextStrike = 0;
  private flashOpacity = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = context;
    this.resizeCanvas();

    // Handle window resize
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.resizeCanvas();
  };

  private resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private createLightningBolt(): LightningBolt {
    const startX = Math.random() * this.canvas.width;
    const startY = 0;
    const segments: { x: number; y: number }[] = [{ x: startX, y: startY }];

    let currentX = startX;
    let currentY = startY;
    const targetY = this.canvas.height;

    // Generate jagged lightning path
    while (currentY < targetY) {
      const stepY = 20 + Math.random() * 40;
      const stepX = (Math.random() - 0.5) * 60;

      currentX += stepX;
      currentY += stepY;

      segments.push({ x: currentX, y: currentY });

      // Occasionally create branches
      if (Math.random() < 0.3 && segments.length > 2) {
        const branchLength = 3 + Math.floor(Math.random() * 5);
        let branchX = currentX;
        let branchY = currentY;

        for (let i = 0; i < branchLength; i++) {
          branchX += (Math.random() - 0.5) * 50;
          branchY += 30 + Math.random() * 30;
          segments.push({ x: branchX, y: branchY });
        }
      }
    }

    return {
      segments,
      opacity: 1,
      lifetime: 0,
      maxLifetime: 10 + Math.random() * 15,
      thickness: 2 + Math.random() * 3,
    };
  }

  private drawBolt(bolt: LightningBolt) {
    if (bolt.segments.length < 2) return;

    this.ctx.save();

    // Main bolt with glow
    this.ctx.strokeStyle = `rgba(236, 72, 153, ${bolt.opacity})`;
    this.ctx.lineWidth = bolt.thickness;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';

    // Outer glow
    this.ctx.shadowBlur = 20;
    this.ctx.shadowColor = `rgba(236, 72, 153, ${bolt.opacity})`;

    this.ctx.beginPath();
    this.ctx.moveTo(bolt.segments[0].x, bolt.segments[0].y);

    for (let i = 1; i < bolt.segments.length; i++) {
      this.ctx.lineTo(bolt.segments[i].x, bolt.segments[i].y);
    }

    this.ctx.stroke();

    // Inner bright core
    this.ctx.strokeStyle = `rgba(255, 255, 255, ${bolt.opacity * 0.8})`;
    this.ctx.lineWidth = bolt.thickness * 0.5;
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = `rgba(255, 255, 255, ${bolt.opacity})`;

    this.ctx.beginPath();
    this.ctx.moveTo(bolt.segments[0].x, bolt.segments[0].y);

    for (let i = 1; i < bolt.segments.length; i++) {
      this.ctx.lineTo(bolt.segments[i].x, bolt.segments[i].y);
    }

    this.ctx.stroke();

    this.ctx.restore();
  }

  private updateBolt(bolt: LightningBolt): boolean {
    bolt.lifetime++;

    // Fade out quickly
    bolt.opacity = 1 - bolt.lifetime / bolt.maxLifetime;

    return bolt.lifetime >= bolt.maxLifetime;
  }

  private triggerLightning() {
    // Create main bolt
    this.bolts.push(this.createLightningBolt());

    // Screen flash effect
    this.flashOpacity = 0.3;

    // Schedule next strike
    this.nextStrike = Date.now() + 2000 + Math.random() * 5000;
  }

  private animate = () => {
    if (!this.isRunning) return;

    // Clear canvas
    this.ctx.fillStyle = 'rgba(10, 14, 39, 0.2)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw screen flash
    if (this.flashOpacity > 0) {
      this.ctx.fillStyle = `rgba(236, 72, 153, ${this.flashOpacity})`;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.flashOpacity *= 0.85;
    }

    // Update and draw bolts
    this.bolts = this.bolts.filter((bolt) => {
      const shouldRemove = this.updateBolt(bolt);
      if (!shouldRemove) {
        this.drawBolt(bolt);
      }
      return !shouldRemove;
    });

    // Trigger random lightning
    if (Date.now() >= this.nextStrike) {
      this.triggerLightning();
    }

    this.animationId = requestAnimationFrame(this.animate);
  };

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.nextStrike = Date.now() + 1000; // First strike after 1 second
    this.animate();
  }

  public stop() {
    this.isRunning = false;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    this.bolts = [];
    this.flashOpacity = 0;
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  public destroy() {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
  }
}
