import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Plans } from './pages/study_plans/plans/plans';
import { Campus } from './pages/campus/campus/campus';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Maintenance } from './components/maintenance/maintenance';
import { Error } from './components/error/error'


export const routes: Routes = [
    { path: '', component: Home },
    { path: 'plans', component: Plans },
    { path: 'campus', component: Campus},
    { path: 'login', component: Login},
    { path: 'register', component: Register},
    { path: 'maintenance', component: Maintenance},
    { path: 'error', component: Error},
    { path: '**', redirectTo: '/error', pathMatch: 'full'}
];

