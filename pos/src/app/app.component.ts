import { Component, inject } from '@angular/core';
import { ChaosService } from './whimsy/chaos.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  private readonly chaos = inject(ChaosService);

  // Starts the app-wide whimsy effects (spice level, imp eyes, confetti) once at launch
  constructor() {
    this.chaos.start();
  }
}
