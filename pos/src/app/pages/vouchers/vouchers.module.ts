import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';
import { VouchersPageRoutingModule } from './vouchers-routing.module';
import { VouchersPage } from './vouchers.page';

@NgModule({
  imports: [CommonModule, IonicModule, VouchersPageRoutingModule],
  declarations: [VouchersPage],
})
export class VouchersPageModule {}
