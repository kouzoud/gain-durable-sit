import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'projects', loadComponent: () => import('./features/projects/projects.component').then(m => m.ProjectsComponent) },
  { path: 'approach', loadComponent: () => import('./features/approach/approach.component').then(m => m.ApproachComponent) },
  { path: 'actions', loadComponent: () => import('./features/actions/actions.component').then(m => m.ActionsComponent) },
  { path: 'partnerships', loadComponent: () => import('./features/partnerships/partnerships.component').then(m => m.PartnershipsComponent) },
  { path: 'contact', loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent) },
  { path: '**', redirectTo: '' }
];
