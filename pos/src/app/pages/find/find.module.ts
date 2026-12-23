import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { FindPageRoutingModule } from './find-routing.module';
import { FindPage } from './find.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, FindPageRoutingModule, WhimsyModule],
  declarations: [FindPage],
})
export class FindPageModule {}
