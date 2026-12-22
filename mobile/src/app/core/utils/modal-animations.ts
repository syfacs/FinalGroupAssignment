import { Animation, createAnimation } from '@ionic/angular/lazy';

// Slides the modal smoothly down from the top edge while darkening the page backdrop
export function topSlideEnterAnimation(baseEl: HTMLElement): Animation {
  const root = baseEl.shadowRoot || baseEl;
  const backdropEl = root.querySelector('ion-backdrop');
  const wrapperEls = root.querySelectorAll('.modal-wrapper, .modal-shadow');

  // Fade the background overlay from invisible to a deep dark tint for strong layer contrast
  const backdropAnimation = createAnimation()
    .addElement(backdropEl!)
    .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

  // Slide the modal sheet down from above the screen (-100%) into its top position (0%)
  const wrapperAnimation = createAnimation()
    .addElement(wrapperEls)
    .beforeStyles({ opacity: 1 })
    .fromTo('transform', 'translateY(-100%)', 'translateY(0%)');

  return createAnimation()
    .addElement(baseEl)
    .easing('cubic-bezier(0.22, 1, 0.36, 1)')
    .duration(320)
    .addAnimation([backdropAnimation, wrapperAnimation]);
}

// Slides the modal smoothly back up out of view while fading away the darkened backdrop
export function topSlideLeaveAnimation(baseEl: HTMLElement): Animation {
  return topSlideEnterAnimation(baseEl)
    .direction('reverse')
    .duration(240);
}
