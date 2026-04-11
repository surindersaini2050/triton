import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Homepage } from './pages/homepage/homepage';
import { Dashboard } from './pages/homepage/dashboard/dashboard';
import { loginAuthGuard } from './auth-guards/login-auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: "full" },
    { path: 'login', component: Login, title: 'Login' },
    { path: 'auth', component: Homepage,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: "full" },
            { path: 'dashboard', component: Dashboard },
            { path: 'team', loadComponent: () => import('./pages/homepage/team/team').then(c => c.Team) },
            { path: 'team/shift/:staffId', loadComponent: () => import('./pages/homepage/team-shift/team-shift').then(c => c.TeamShift) },
            { path: 'team/shift-form/:staffId', loadComponent: () => import('./pages/homepage/team-shift-form/team-shift-form').then(c => c.TeamShiftForm) },
        ],
        canActivate: [ loginAuthGuard]
    },
    { path: '**', redirectTo: 'login' },
];
