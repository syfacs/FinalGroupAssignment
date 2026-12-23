import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { VouchersPageRoutingModule } from './vouchers-routing.module';
import { VouchersPage } from './vouchers.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, IonicModule, VouchersPageRoutingModule, WhimsyModule],
  declarations: [VouchersPage],
})
export class VouchersPageModule {}
