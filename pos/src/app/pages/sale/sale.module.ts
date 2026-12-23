import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { SalePageRoutingModule } from './sale-routing.module';
import { SalePage } from './sale.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, SalePageRoutingModule, WhimsyModule],
  declarations: [SalePage],
})
export class SalePageModule {}
