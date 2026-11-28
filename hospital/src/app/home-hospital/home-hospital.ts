import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home-hospital',
  styleUrl: './home-hospital.css',
  templateUrl: './home-hospital.html',
})
export class HomeHospital {

  visits = 0;

  menuOptions = [
    { title: 'Buscar enfermeros', route: '/search-nurses' },
    { title: 'Lista de todos los enfermeros', route: '/nurses-list' },
  ];

  incrementVisits(): void {
    this.visits++;
  }

}
