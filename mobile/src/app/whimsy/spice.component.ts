import { Component, inject, signal } from '@angular/core';
import { ChaosService, spiceLevel } from './chaos.service';

// Chilli dial that sets how lively the app is (calm, spicy, extra spicy)
@Component({
  selector: 'app-spice',
  standalone: false,
  template: `
    <button type="button" class="lm-spice" (click)="turnUp()" aria-label="Change animation level">
      <span class="lm-spice-chillies" aria-hidden="true">
        @for (chilli of [1, 2, 3]; track chilli) {
          <svg><use href="assets/whimsy/foods.svg#chilli"></use></svg>
        }
      </span>
      <span aria-live="polite">{{ names[level()] }}</span>
    </button>
  `,
})
export class SpiceComponent {
  private readonly chaos = inject(ChaosService);

  readonly names = ['Kurang pedas', 'Pedas', 'Extra pedas'];
  readonly level = signal(spiceLevel());

  // Moves the dial to the next level
  turnUp(): void {
    this.chaos.nextSpice();
    this.level.set(spiceLevel());
  }
}
