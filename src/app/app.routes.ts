import { Routes } from '@angular/router';
import {UserGridComponent} from './pages/user-grid/user-grid.component';
import {activateAuthenticatedGuard} from './guards/activate-authenticated-guard';
import {LoginComponent} from './pages/login/login.component';
import {activateUnauthenticatedGuard} from './guards/activate-unauthenticated-guard';

export const routes: Routes = [
  { path: "users/grid", component: UserGridComponent, canActivate: [activateAuthenticatedGuard] },
  { path: "login", component: LoginComponent, canActivate: [activateUnauthenticatedGuard] },
];
