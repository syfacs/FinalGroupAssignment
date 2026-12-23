import { Component, Input, OnChanges, signal } from '@angular/core';

// Shows a number as rolling odometer reels, e.g. <app-reels [value]="1248"></app-reels>
@Component({
  selector: 'app-reels',
  standalone: false,
  template: `
    <span class="lm-hidden-text">{{ text() }}</span>
    <span class="lm-reels" aria-hidden="true">
      @for (character of rolled(); track $index) {
        @if (character === ',') {
          <span class="lm-reel">,</span>
        } @else {
          <span class="lm-reel">
            <span class="lm-reel-strip" [style.transform]="'translateY(-' + +character * 10 + '%)'">
              @for (digit of digits; track digit) {
                <span>{{ digit }}</span>
              }
            </span>
          </span>
        }
      }
    </span>
  `,
})
export class ReelsComponent implements OnChanges {
  @Input() value = 0;

  readonly digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  readonly text = signal('0');
  readonly rolled = signal<string[]>(['0']);

  // Runs when the number changes: lines up blank reels first, then lets them roll to the new digits
  ngOnChanges(): void {
    const newText = Math.round(this.value || 0).toLocaleString('en-MY');
    this.text.set(newText);

    if (newText.length !== this.rolled().length) {
      this.rolled.set(newText.split('').map((character) => (character === ',' ? ',' : '0')));
    }
    setTimeout(() => this.rolled.set(newText.split('')), 60);
  }
}
