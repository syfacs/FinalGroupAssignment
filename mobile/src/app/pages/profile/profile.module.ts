import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { ProfilePageRoutingModule } from './profile-routing.module';
import { ProfilePage } from './profile.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, IonicModule, ProfilePageRoutingModule, WhimsyModule],
  declarations: [ProfilePage],
})
export class ProfilePageModule {}
