import { Animation, createAnimation } from '@ionic/angular/lazy';
import { spiceLevel } from '../../whimsy/chaos.service';

// Drops the ticket in from above on its strings and lets it swing until it settles
export function ticketDropAnimation(baseEl: HTMLElement): Animation {
  const root = baseEl.shadowRoot || baseEl;

  // Fade the dark overlay in behind the ticket
  const backdropAnimation = createAnimation()
    .addElement(root.querySelector('ion-backdrop')!)
    .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

  // Each keyframe swings the other way by a smaller angle, like something hanging on a rope
  const ticketAnimation = createAnimation()
    .addElement(root.querySelectorAll('.modal-wrapper, .modal-shadow'))
    .beforeStyles({ opacity: 1, 'transform-origin': '50% 0' })
    .keyframes([
      { offset: 0, transform: 'translateY(-105%) rotate(-12deg)' },
      { offset: 0.4, transform: 'translateY(0) rotate(7deg)' },
      { offset: 0.6, transform: 'translateY(0) rotate(-4.5deg)' },
      { offset: 0.8, transform: 'translateY(0) rotate(2deg)' },
      { offset: 1, transform: 'translateY(0) rotate(0)' },
    ]);

  return createAnimation()
    .addElement(baseEl)
    .easing('ease-out')
    .duration(spiceLevel() === 0 ? 1 : 950)
    .addAnimation([backdropAnimation, ticketAnimation]);
}

// Tears the lower half off along the dashed line, then yanks the rest back up
export function ticketTearAnimation(baseEl: HTMLElement): Animation {
  const root = baseEl.shadowRoot || baseEl;

  const backdropAnimation = createAnimation()
    .addElement(root.querySelector('ion-backdrop')!)
    .fromTo('opacity', 'var(--backdrop-opacity)', '0');

  const pullUpAnimation = createAnimation()
    .addElement(root.querySelectorAll('.modal-wrapper, .modal-shadow'))
    .keyframes([
      { offset: 0, transform: 'translateY(0)' },
      { offset: 0.45, transform: 'translateY(14px)' },
      { offset: 1, transform: 'translateY(-110%)' },
    ]);

  const animation = createAnimation()
    .addElement(baseEl)
    .easing('ease-in')
    .duration(spiceLevel() === 0 ? 1 : 620)
    .addAnimation([backdropAnimation, pullUpAnimation]);

  const lowerHalf = baseEl.querySelector('.ticket-body');
  if (lowerHalf) {
    const tearAnimation = createAnimation()
      .addElement(lowerHalf)
      .beforeStyles({ 'transform-origin': '0 0' })
      .keyframes([
        { offset: 0, transform: 'none' },
        { offset: 0.35, transform: 'translateY(16px) rotate(9deg)' },
        { offset: 1, transform: 'translateY(170vh) rotate(38deg)' },
      ]);
    animation.addAnimation(tearAnimation);
  }

  return animation;
}
