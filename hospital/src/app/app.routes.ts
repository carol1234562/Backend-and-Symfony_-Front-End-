import { Routes } from '@angular/router';
import { HomeHospital } from './home-hospital/home-hospital';
import { Login } from './login/login';
import { Register } from './register/register';
import { SearchNurses } from './search-nurses/search-nurses';
import { NursesList } from './nurses-list/nurses-list';


export const routes: Routes = [
  { path: '', title: 'Home Page', component: HomeHospital},
  { path: 'login', title: 'App Login Page', component: Login },
  { path: 'register', title: 'App Register Page', component: Register },
  { path: 'search-nurses', title: 'App Search Nurses Page', component: SearchNurses },
  { path: 'nurses-list', title: 'App Nurses List', component: NursesList }
];