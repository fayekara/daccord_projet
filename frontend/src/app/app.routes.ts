import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login').then((m) => m.Login) },
  {
    path: '',
    loadComponent: () => import('./layout/shell/shell').then((m) => m.Shell),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'clients', pathMatch: 'full' },
      {
        path: 'clients',
        loadComponent: () => import('./pages/clients-list/clients-list').then((m) => m.ClientsList),
      },
      {
        path: 'clients/nouveau',
        loadComponent: () => import('./pages/client-form/client-form').then((m) => m.ClientForm),
      },
      {
        path: 'clients/:id/modifier',
        loadComponent: () => import('./pages/client-form/client-form').then((m) => m.ClientForm),
      },
    ],
  },
  { path: '**', redirectTo: 'clients' },
];
