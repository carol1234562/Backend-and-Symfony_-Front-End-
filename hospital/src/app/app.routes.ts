import { Routes } from '@angular/router';
import { HomeHospital } from './home-hospital/home-hospital';
import { Login } from './login/login';
import { Register } from './register/register';

export const routes: Routes = [
  { path: '', title: 'Home Page', component: HomeHospital},
  { path: 'login', title: 'App Login Page', component: Login },
  { path: 'register', title: 'App Register Page', component: Register }
];