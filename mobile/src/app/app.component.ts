import { Component } from '@angular/core';
import { ChaosService } from './whimsy/chaos.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  // Starts the app-wide whimsy effects (spice level, imp eyes, confetti) once at launch
  constructor(chaos: ChaosService) {
    chaos.start();
  }
}
