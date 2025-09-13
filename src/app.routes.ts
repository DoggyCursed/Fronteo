import { Routes } from '@angular/router';
import { LoginComponent } from './app/auth/login/login';
import { RegisterComponent } from './app/auth/register/register';
import { LogoutComponent } from './app/auth/logout/logout';
import { HomeComponent } from './app/home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'logout', component: LogoutComponent },
  { path: '**', redirectTo: 'home' },
  { path: 'home', component: HomeComponent },
];
