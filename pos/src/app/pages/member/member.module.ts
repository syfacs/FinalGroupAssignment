import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';
import { MemberPageRoutingModule } from './member-routing.module';
import { MemberPage } from './member.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, IonicModule, MemberPageRoutingModule, WhimsyModule],
  declarations: [MemberPage],
})
export class MemberPageModule {}
