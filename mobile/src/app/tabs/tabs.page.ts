import { Component, ElementRef } from '@angular/core';
import { bloomTab } from '../whimsy/flower-wipe';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage {
  // Hosts the 5 main customer bottom tabs: Home, Vouchers, Rewards, History, and Profile
  constructor(private host: ElementRef<HTMLElement>) {}

  // Opens the newly chosen tab with the flower wipe
  onTabChange(): void {
    const page = this.host.nativeElement.querySelector<HTMLElement>(
      'ion-router-outlet > .ion-page:not(.ion-page-hidden)'
    );
    bloomTab(page);
  }
}
