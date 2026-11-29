import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NURSES } from '../nurses.data';

@Component({
  imports: [RouterLink],
  selector: 'app-nurses-list',
  styleUrl: './nurses-list.css',
  templateUrl: './nurses-list.html',
})
export class NursesList {

  nurses = NURSES;

  buttonNurseMessage = '';

  selectNurse(name: string) {
    this.buttonNurseMessage = `Has seleccionado al enfermero/a: ${name}`;
  }
}
