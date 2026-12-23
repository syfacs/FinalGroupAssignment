import { Component, ElementRef, inject } from '@angular/core';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { arrowBackOutline, cardOutline, pricetagOutline, receiptOutline } from 'ionicons/icons';
import { PosStateService } from '../../core/pos-state.service';
import { bloomTab } from '../../whimsy/flower-wipe';

@Component({
  selector: 'app-member',
  templateUrl: './member.page.html',
  styleUrls: ['./member.page.scss'],
  standalone: false,
})
export class MemberPage {
  private readonly posState = inject(PosStateService);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly selectedCustomer$ = this.posState.selectedCustomer$;

  constructor() {
    addIcons({ arrowBackOutline, cardOutline, pricetagOutline, receiptOutline });
  }

  // Opens the newly chosen tab with the flower wipe
  onTabChange(): void {
    const page = this.host.nativeElement.querySelector<HTMLElement>(
      'ion-router-outlet > .ion-page:not(.ion-page-hidden)'
    );
    bloomTab(page);
  }

  onBack(): void {
    this.posState.clearSelectedCustomer();
    void this.router.navigateByUrl('/find', { replaceUrl: true });
  }
}
