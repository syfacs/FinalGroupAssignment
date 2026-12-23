import { NgModule } from '@angular/core';
import { BackdropComponent } from './backdrop.component';
import { DanceComponent } from './dance.component';
import { ImpComponent } from './imp.component';
import { ParadeComponent } from './parade.component';
import { ReelsComponent } from './reels.component';
import { SpiceComponent } from './spice.component';

// Shares the LoyalMan imp, wallpaper, food parade, dancing text, number reels and spice dial with every page module.
// The whole whimsy/ folder is the same in mobile/ and pos/, so change both copies together.
@NgModule({
  declarations: [BackdropComponent, DanceComponent, ImpComponent, ParadeComponent, ReelsComponent, SpiceComponent],
  exports: [BackdropComponent, DanceComponent, ImpComponent, ParadeComponent, ReelsComponent, SpiceComponent],
})
export class WhimsyModule {}
