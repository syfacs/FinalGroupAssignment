import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberPage } from './member.page';

const routes: Routes = [
  {
    path: '',
    component: MemberPage,
    children: [
      {
        path: 'sale',
        loadChildren: () => import('../sale/sale.module').then((m) => m.SalePageModule),
      },
      {
        path: 'vouchers',
        loadChildren: () =>
          import('../vouchers/vouchers.module').then((m) => m.VouchersPageModule),
      },
      {
        path: 'transactions',
        loadChildren: () =>
          import('../transactions/transactions.module').then((m) => m.TransactionsPageModule),
      },
      {
        path: '',
        redirectTo: 'sale',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MemberPageRoutingModule {}
