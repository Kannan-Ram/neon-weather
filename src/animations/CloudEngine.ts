// Cloud Animation Engine
// Creates drifting translucent cloud shapes with neon edges

interface Cloud {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  opacity: number;
  color: string;
}

export class CloudEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private clouds: Cloud[] = [];
  private animationId: number | null = null;
  private isRunning = false;
  private cloudCount = 8;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = context;
    this.resizeCanvas();
    this.initClouds();

    // Handle window resize
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.resizeCanvas();
    this.initClouds();
  };

  private resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private initClouds() {
    this.clouds = [];
    for (let i = 0; i < this.cloudCount; i++) {
      this.clouds.push(this.createCloud());
    }
  }

  private createCloud(startFromLeft = false): Cloud {
    const colors = [
      'rgba(139, 92, 246, 0.15)', // Purple
      'rgba(59, 130, 246, 0.15)', // Blue
      'rgba(236, 72, 153, 0.15)', // Magenta
    ];

    return {
      x: startFromLeft ? -200 : Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height * 0.6,
      width: 150 + Math.random() * 200,
      height: 60 + Math.random() * 80,
      speed: 0.2 + Math.random() * 0.5,
      opacity: 0.3 + Math.random() * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }

  private drawCloud(cloud: Cloud) {
    this.ctx.save();

    // Create gradient for cloud
    const gradient = this.ctx.createRadialGradient(
      cloud.x + cloud.width / 2,
      cloud.y + cloud.height / 2,
      0,
      cloud.x + cloud.width / 2,
      cloud.y + cloud.height / 2,
      cloud.width / 2
    );

    gradient.addColorStop(0, cloud.color);
    gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');

    // Add glow effect
    this.ctx.shadowBlur = 30;
    this.ctx.shadowColor = cloud.color;

    // Draw cloud as multiple overlapping circles
    this.ctx.fillStyle = gradient;

    const circles = 5;
    for (let i = 0; i < circles; i++) {
      const circleX = cloud.x + (i / circles) * cloud.width;
      const circleY =
        cloud.y +
        cloud.height / 2 +
        Math.sin((i / circles) * Math.PI) * (cloud.height / 4);
      const radius = cloud.width / circles + Math.random() * 20;

      this.ctx.beginPath();
      this.ctx.arc(circleX, circleY, radius, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.restore();
  }

  private updateCloud(cloud: Cloud) {
    cloud.x += cloud.speed;

    // Gentle vertical oscillation
    cloud.y += Math.sin(cloud.x * 0.01) * 0.2;

    // Reset cloud when it goes off screen
    if (cloud.x > this.canvas.width + cloud.width) {
      Object.assign(cloud, this.createCloud(true));
    }
  }

  private animate = () => {
    if (!this.isRunning) return;

    // Clear canvas with fade effect
    this.ctx.fillStyle = 'rgba(10, 14, 39, 0.03)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Update and draw all clouds
    this.clouds.forEach((cloud) => {
      this.updateCloud(cloud);
      this.drawCloud(cloud);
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
