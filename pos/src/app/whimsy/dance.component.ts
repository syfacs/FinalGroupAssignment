import { Component, Input } from '@angular/core';

// Text whose letters drop in one by one and then hop, e.g. <app-dance text="LoyalMan"></app-dance>
@Component({
  selector: 'app-dance',
  standalone: false,
  template: `
    <span class="lm-hidden-text">{{ text }}</span>
    <span class="lm-dance" aria-hidden="true">
      @for (letter of text.split(''); track $index) {
        <span [style.--i]="$index">{{ letter === ' ' ? '\u00a0' : letter }}</span>
      }
    </span>
  `,
})
export class DanceComponent {
  @Input() text = '';
}
