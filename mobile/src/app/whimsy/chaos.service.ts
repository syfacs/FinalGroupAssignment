import { Injectable } from '@angular/core';

// One flying piece of confetti
interface Crumb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  color: string;
  shape: number;
  life: number;
}

const SPICE_KEY = 'loyalman_spice';
const CRUMB_COLORS = ['#d4146a', '#ffc21a', '#35cbbb', '#ff5a36', '#9bdc5a', '#fffaf0'];
const INK = '#2a0f26';

// Last spot the user touched; page wipes bloom from here
export const lastTouch = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

// Returns how lively the app should be: 0 = calm, 1 = spicy, 2 = extra spicy
export function spiceLevel(): number {
  return Number(document.documentElement.dataset['spice'] ?? 0);
}

// Builds a scalloped flower polygon around (x, y); used as the shape of every page wipe
export function flowerShape(x: number, y: number, radius: number, turn: number): string {
  const points: string[] = [];
  for (let i = 0; i < 80; i++) {
    const angle = (i / 80) * Math.PI * 2;
    const petal = radius * (0.86 + 0.14 * Math.abs(Math.cos(angle * 5)));
    const px = x + petal * Math.cos(angle + turn);
    const py = y + petal * Math.sin(angle + turn);
    points.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
  }
  return `polygon(${points.join(',')})`;
}

// Runs the app-wide effects: spice level, imp eyes and confetti.
// The same file lives in mobile/ and pos/, so change both copies together.
@Injectable({ providedIn: 'root' })
export class ChaosService {
  private crumbs: Crumb[] = [];
  private canvas: HTMLCanvasElement | null = null;

  // Called once by AppComponent: loads the spice level and starts listening for touches
  start(): void {
    this.applySpice(this.readSpice());

    document.addEventListener(
      'pointerdown',
      (event) => {
        lastTouch.x = event.clientX;
        lastTouch.y = event.clientY;
        this.lookAt(event.clientX, event.clientY);
        if (spiceLevel() === 2) {
          this.throwCrumbs(event.clientX, event.clientY, 7, 6);
        }
      },
      true
    );
    document.addEventListener('pointermove', (event) => this.lookAt(event.clientX, event.clientY));
    document.addEventListener('input', (event) => this.readAlong(event.target as HTMLInputElement));
  }

  // Moves to the next spice level (calm -> spicy -> extra spicy -> calm) and saves it
  nextSpice(): void {
    const next = (spiceLevel() + 1) % 3;
    localStorage.setItem(SPICE_KEY, String(next));
    this.applySpice(next);
    if (next === 2) {
      this.party();
    }
  }

  // Throws the big "something good happened" confetti from three spots
  party(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.throwCrumbs(w * 0.5, h * 0.35, 60, 15);
    this.throwCrumbs(0, h * 0.7, 35, 17);
    this.throwCrumbs(w, h * 0.7, 35, 17);
  }

  // Shakes a card to say "nope", e.g. after a failed login
  shake(card: HTMLElement | null | undefined): void {
    if (!card) {
      return;
    }
    card.classList.remove('lm-shake');
    void card.offsetWidth; // Forces the browser to restart the animation
    card.classList.add('lm-shake');
  }

  // Throws a burst of paper flowers, coins and strips from (x, y)
  throwCrumbs(x: number, y: number, amount: number, power: number): void {
    if (spiceLevel() === 0) {
      return;
    }

    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = power * (0.35 + Math.random() * 0.65);
      this.crumbs.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - power * 0.6,
        size: 6 + Math.random() * 8,
        angle,
        spin: (Math.random() - 0.5) * 0.4,
        color: CRUMB_COLORS[i % CRUMB_COLORS.length],
        shape: i % 3,
        life: 1,
      });
    }

    if (!this.canvas) {
      this.canvas = document.createElement('canvas');
      this.canvas.className = 'lm-confetti';
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
      this.canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(this.canvas);
      requestAnimationFrame(() => this.drawCrumbs());
    }
  }

  // Moves and paints every crumb once per frame, then removes the canvas when none are left
  private drawCrumbs(): void {
    const canvas = this.canvas;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen) {
      return;
    }

    pen.clearRect(0, 0, canvas.width, canvas.height);
    for (const crumb of this.crumbs) {
      crumb.vy += 0.42;
      crumb.vx *= 0.985;
      crumb.x += crumb.vx;
      crumb.y += crumb.vy;
      crumb.angle += crumb.spin;
      crumb.life -= 0.009;
      this.paintCrumb(pen, crumb);
    }
    this.crumbs = this.crumbs.filter((crumb) => crumb.life > 0 && crumb.y < canvas.height + 40);

    if (this.crumbs.length > 0) {
      requestAnimationFrame(() => this.drawCrumbs());
    } else {
      canvas.remove();
      this.canvas = null;
    }
  }

  // Paints one crumb: shape 0 is a flower, 1 is a coin, 2 is a paper strip
  private paintCrumb(pen: CanvasRenderingContext2D, crumb: Crumb): void {
    pen.save();
    pen.translate(crumb.x, crumb.y);
    pen.rotate(crumb.angle);
    pen.fillStyle = crumb.color;
    pen.strokeStyle = INK;
    pen.lineWidth = 2;
    pen.beginPath();
    if (crumb.shape === 0) {
      for (let i = 0; i <= 30; i++) {
        const a = (i / 30) * Math.PI * 2;
        const r = crumb.size * (0.6 + 0.4 * Math.abs(Math.cos(a * 2.5)));
        pen.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
    } else if (crumb.shape === 1) {
      const squash = Math.abs(Math.cos(crumb.angle)) * crumb.size * 0.7 + 1;
      pen.ellipse(0, 0, crumb.size * 0.7, squash, 0, 0, Math.PI * 2);
    } else {
      pen.rect(-crumb.size * 0.8, -3, crumb.size * 1.6, 6);
    }
    pen.closePath();
    pen.fill();
    pen.stroke();
    pen.restore();
  }

  // Points every imp's pupils at a spot on the screen
  private lookAt(x: number, y: number): void {
    document.querySelectorAll<HTMLElement>('.lm-imp').forEach((imp) => {
      const box = imp.getBoundingClientRect();
      const dx = x - (box.left + box.width / 2);
      const dy = y - (box.top + box.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, distance / 160);
      imp.style.setProperty('--px', ((dx / distance) * 8 * pull).toFixed(1));
      imp.style.setProperty('--py', ((dy / distance) * 9 * pull).toFixed(1));
    });
  }

  // Makes the imps read along with whatever is being typed
  private readAlong(field: HTMLInputElement): void {
    const box = field.getBoundingClientRect();
    const typed = String(field.value ?? '').length * 8;
    this.lookAt(box.left + Math.min(typed, box.width), box.top + box.height / 2);
  }

  // Reads the saved spice level; devices set to "reduce motion" start calm
  private readSpice(): number {
    const saved = localStorage.getItem(SPICE_KEY);
    if (saved === '0' || saved === '1' || saved === '2') {
      return Number(saved);
    }
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 2;
  }

  // Puts the spice level on <html data-spice="..."> so the CSS knows how much to move
  private applySpice(level: number): void {
    document.documentElement.dataset['spice'] = String(level);
  }
}
