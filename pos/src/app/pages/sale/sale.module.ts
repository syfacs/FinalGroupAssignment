import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { SalePageRoutingModule } from './sale-routing.module';
import { SalePage } from './sale.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, SalePageRoutingModule],
  declarations: [SalePage],
})
export class SalePageModule {}
