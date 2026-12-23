import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { RewardsPageRoutingModule } from './rewards-routing.module';
import { RewardsPage } from './rewards.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, IonicModule, RewardsPageRoutingModule, WhimsyModule],
  declarations: [RewardsPage],
})
export class RewardsPageModule {}
