import { Routes } from '@angular/router';
import { HomeHospital } from './home-hospital/home-hospital';
import { Login } from './login/login';
import { Register } from './register/register';
import { NursesList } from './nurses-list/nurses-list';
import { SearchNurses } from './search-nurses/search-nurses';
import { Profile } from './profile/profile';

export const routes: Routes = [
  { path: '', title: 'Inicio - Hospital Care', component: HomeHospital },
  { path: 'login', title: 'Login - Hospital Care', component: Login },
  { path: 'register', title: 'Registro - Hospital Care', component: Register },
  { path: 'nurses-list', title: 'Enfermeros - Hospital Care', component: NursesList },
  { path: 'search-nurses', title: 'Buscar - Hospital Care', component: SearchNurses },
  { path: 'profile', title: 'Mi Perfil - Hospital Care', component: Profile },
  { path: '**', redirectTo: '' }
];