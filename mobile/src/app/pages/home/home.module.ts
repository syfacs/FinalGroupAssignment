import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';

import { HomePageRoutingModule } from './home-routing.module';
import { HomePage } from './home.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, IonicModule, HomePageRoutingModule, WhimsyModule],
  declarations: [HomePage],
})
export class HomePageModule {}
