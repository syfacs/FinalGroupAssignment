import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { arrowBackOutline, cardOutline, pricetagOutline, receiptOutline } from 'ionicons/icons';
import { PosStateService } from '../../core/pos-state.service';

@Component({
  selector: 'app-member',
  templateUrl: './member.page.html',
  styleUrls: ['./member.page.scss'],
  standalone: false,
})
export class MemberPage {
  private readonly posState = inject(PosStateService);
  private readonly router = inject(Router);

  readonly selectedCustomer$ = this.posState.selectedCustomer$;

  constructor() {
    addIcons({ arrowBackOutline, cardOutline, pricetagOutline, receiptOutline });
  }

  onBack(): void {
    this.posState.clearSelectedCustomer();
    void this.router.navigateByUrl('/find', { replaceUrl: true });
  }
}
