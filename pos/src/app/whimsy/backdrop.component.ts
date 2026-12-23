import { Component, Input } from '@angular/core';

// Living wallpaper behind a page: Peranakan tiles, optional circus rays, and floating food.
// Put it inside <ion-content> with slot="fixed".
@Component({
  selector: 'app-backdrop',
  standalone: false,
  host: { class: 'lm-backdrop', 'aria-hidden': 'true' },
  template: `
    @if (rays) {
      <div class="lm-rays"></div>
    }
    <div class="lm-tiles"></div>
    @for (critter of critters; track critter.food) {
      <i
        class="lm-critter"
        [style.--x]="critter.x"
        [style.--y]="critter.y"
        [style.--s]="critter.size"
        [style.--t]="critter.time"
        [style.--d]="critter.delay"
        [style.--r]="critter.turn"
      >
        <svg><use [attr.href]="'assets/whimsy/foods.svg#' + critter.food"></use></svg>
      </i>
    }
  `,
})
export class BackdropComponent {
  @Input() rays = false;

  // Each critter gets its own column, size and speed; negative delays start them mid-fall
  readonly critters = [
    { food: 'egg', x: '4%', y: '16%', size: '58px', time: '17s', delay: '-3s', turn: '300deg' },
    { food: 'chilli', x: '80%', y: '9%', size: '52px', time: '13s', delay: '-9s', turn: '-420deg' },
    { food: 'puff', x: '62%', y: '44%', size: '66px', time: '19s', delay: '-14s', turn: '360deg' },
    { food: 'teh', x: '20%', y: '66%', size: '54px', time: '15s', delay: '-6s', turn: '-280deg' },
    { food: 'nasi', x: '86%', y: '74%', size: '60px', time: '21s', delay: '-1s', turn: '320deg' },
    { food: 'ketupat', x: '40%', y: '86%', size: '56px', time: '16s', delay: '-11s', turn: '-360deg' },
  ];
}
