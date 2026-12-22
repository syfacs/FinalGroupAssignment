import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';
import { MemberPageRoutingModule } from './member-routing.module';
import { MemberPage } from './member.page';

@NgModule({
  imports: [CommonModule, IonicModule, MemberPageRoutingModule],
  declarations: [MemberPage],
})
export class MemberPageModule {}
