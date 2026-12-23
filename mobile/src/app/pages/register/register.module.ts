import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

import { RegisterPageRoutingModule } from './register-routing.module';
import { RegisterPage } from './register.page';
import { WhimsyModule } from '../../whimsy/whimsy.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, RegisterPageRoutingModule, WhimsyModule],
  declarations: [RegisterPage],
})
export class RegisterPageModule {}
