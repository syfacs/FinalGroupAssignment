import { Component } from '@angular/core';

// A line of food waddling across the screen, for the bottom of the login pages
@Component({
  selector: 'app-parade',
  standalone: false,
  host: { class: 'lm-parade', 'aria-hidden': 'true' },
  styles: [':host { display: block; }'],
  template: `
    <div class="lm-parade-line">
      @for (food of line; track $index) {
        <svg><use [attr.href]="'assets/whimsy/foods.svg#' + food"></use></svg>
      }
    </div>
  `,
})
export class ParadeComponent {
  private readonly foods = ['egg', 'chilli', 'puff', 'teh', 'nasi', 'ketupat', 'satay', 'kuih'];

  // The same foods repeat four times so the loop has no visible gap on wide screens
  readonly line = [...this.foods, ...this.foods, ...this.foods, ...this.foods];
}
