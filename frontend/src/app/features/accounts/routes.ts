import { Routes } from '@angular/router';
import { AccountsListPage } from './ui/accounts-list.page';
import { AccountDetailPage } from './ui/account-detail.page';
export const ACCOUNTS_ROUTES: Routes = [
  { path: '', component: AccountsListPage },
  { path: ':id', component: AccountDetailPage }
];
