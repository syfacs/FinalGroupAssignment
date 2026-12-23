import { Animation, createAnimation } from '@ionic/angular/lazy';
import { flowerShape, lastTouch, spiceLevel } from './chaos.service';

// Page transition for the whole app: the new page blooms open as a spinning flower
// from the last spot the user touched, while the old page shrinks and tips away.
export function flowerWipe(_navEl: HTMLElement, opts: any): Animation {
  const entering: HTMLElement = opts.enteringEl;
  const leaving: HTMLElement | undefined = opts.leavingEl;
  const wipe = createAnimation().duration(spiceLevel() === 0 ? 1 : 720);

  const reach = Math.hypot(window.innerWidth, window.innerHeight) * 1.2;
  const bloom = createAnimation()
    .addElement(entering)
    .beforeRemoveClass('ion-page-invisible')
    .beforeStyles({ 'z-index': '102' })
    .afterClearStyles(['z-index', 'clip-path'])
    .easing('cubic-bezier(0.6, 0, 0.3, 1)')
    .fromTo(
      'clipPath',
      flowerShape(lastTouch.x, lastTouch.y, 0, -1.6),
      flowerShape(lastTouch.x, lastTouch.y, reach, 0)
    );
  wipe.addAnimation(bloom);

  if (leaving) {
    const tipAway = createAnimation()
      .addElement(leaving)
      .afterClearStyles(['transform'])
      .easing('ease-in')
      .fromTo('transform', 'none', 'scale(0.88) rotate(-4deg)');
    wipe.addAnimation(tipAway);
  }

  return wipe;
}

// Same bloom for bottom tabs, which Ionic switches instantly without a page transition
export function bloomTab(page: HTMLElement | null | undefined): void {
  if (!page || spiceLevel() === 0) {
    return;
  }
  const box = page.getBoundingClientRect();
  const x = lastTouch.x - box.left;
  const y = lastTouch.y - box.top;
  const reach = Math.hypot(window.innerWidth, window.innerHeight) * 1.2;
  page.animate(
    { clipPath: [flowerShape(x, y, 0, -1.6), flowerShape(x, y, reach, 0)] },
    { duration: 620, easing: 'cubic-bezier(0.6, 0, 0.3, 1)' }
  );
}
