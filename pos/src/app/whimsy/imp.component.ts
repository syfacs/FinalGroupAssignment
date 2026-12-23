import { Component, Input } from '@angular/core';

export type ImpMood = 'idle' | 'happy' | 'laugh' | 'sad' | 'shy' | 'peek';

// The LoyalMan imp. Mood changes its face, hat changes its job, and "peeking" cuts it off
// at the hands so it can hang over the top edge of a card.
@Component({
  selector: 'app-imp',
  standalone: false,
  host: {
    class: 'lm-imp',
    '[class.is-peeking]': 'peeking',
    '[attr.data-mood]': 'mood',
    '[attr.data-hat]': 'hat',
  },
  templateUrl: './imp.component.html',
})
export class ImpComponent {
  @Input() mood: ImpMood = 'idle';
  @Input() hat: 'none' | 'visor' | 'top' | 'chef' = 'none';
  @Input() peeking = false;
}
