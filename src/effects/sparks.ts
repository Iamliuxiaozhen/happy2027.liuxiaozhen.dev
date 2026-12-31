interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
}

const SPARK_COLORS = ['#fdba74', '#fed7aa', '#93c5fd', '#6ee7b7', '#ffffff'] as const;

export class SparkEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly reducedMotion: boolean;
  private particles: Particle[] = [];
  private rafId: number | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Failed to acquire 2D canvas context');
    }
    this.ctx = context;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.resize();
    window.addEventListener('resize', this.resize);
  }

  private readonly resize = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  public spawnBurst(x: number, y: number, count = 40): void {
    if (this.reducedMotion) return;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 1.4 + Math.random() * 4.4;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        size: 1.4 + Math.random() * 1.8,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
      });
    }

    this.ensureLoop();
  }

  public triggerCelebration(): void {
    if (this.reducedMotion) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.spawnBurst(w * 0.5, h * 0.34, 56);
    window.setTimeout(() => this.spawnBurst(w * 0.28, h * 0.42, 36), 240);
    window.setTimeout(() => this.spawnBurst(w * 0.72, h * 0.38, 36), 460);
  }

  private ensureLoop(): void {
    if (this.rafId !== null) return;
    this.rafId = window.requestAnimationFrame(this.frame);
  }

  private readonly frame = (): void => {
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.055;
      p.vx *= 0.985;
      p.life -= p.decay;

      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(p.x, p.y, p.size, p.size);
    }

    this.ctx.globalAlpha = 1;

    if (this.particles.length > 0) {
      this.rafId = window.requestAnimationFrame(this.frame);
    } else {
      this.rafId = null;
    }
  };
}
