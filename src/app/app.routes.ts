import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent), data: { hideLayout: true } },
  { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent), canActivate: [authGuard] },
  { path: 'company-settings', loadComponent: () => import('./pages/company-settings/company-settings').then(m => m.CompanySettingsComponent), canActivate: [authGuard] },
  { path: 'users', loadComponent: () => import('./pages/users/users').then(m => m.UsersComponent), canActivate: [authGuard] },
  { path: 'governance', loadComponent: () => import('./pages/governance/governance').then(m => m.GovernanceComponent), canActivate: [authGuard] },
  { path: 'general-assembly', loadComponent: () => import('./pages/general-assembly/general-assembly').then(m => m.GeneralAssemblyComponent), canActivate: [authGuard] },
  { path: 'board-directors', loadComponent: () => import('./pages/board-directors/board-directors').then(m => m.BoardDirectorsComponent), canActivate: [authGuard] },
  { path: 'committees', loadComponent: () => import('./pages/committees/committees').then(m => m.CommitteesComponent), canActivate: [authGuard] },
  { path: 'internal-audit', loadComponent: () => import('./pages/internal-audit/internal-audit').then(m => m.InternalAuditComponent), canActivate: [authGuard] },
  { path: 'compliance', loadComponent: () => import('./pages/compliance/compliance').then(m => m.ComplianceComponent), canActivate: [authGuard] },
  { path: 'risks', loadComponent: () => import('./pages/risks/risks').then(m => m.RisksComponent), canActivate: [authGuard] },
  { path: 'consultations', loadComponent: () => import('./pages/consultations/consultations').then(m => m.ConsultationsComponent), canActivate: [authGuard] },
  { path: 'settings', loadComponent: () => import('./pages/settings/settings').then(m => m.SettingsComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
