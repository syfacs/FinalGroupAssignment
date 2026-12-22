import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { FindPageRoutingModule } from './find-routing.module';
import { FindPage } from './find.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, FindPageRoutingModule],
  declarations: [FindPage],
})
export class FindPageModule {}
