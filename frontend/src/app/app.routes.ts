import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadChildren: () => import('./features/dashboard/routes').then(m => m.DASHBOARD_ROUTES) },
  { path: 'accounts', loadChildren: () => import('./features/accounts/routes').then(m => m.ACCOUNTS_ROUTES) },
  { path: 'auth', loadChildren: () => import('./features/auth/routes').then(m => m.AUTH_ROUTES) },
  { path: '**', redirectTo: '' }
];
