import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NURSES } from '../nurses.data';

@Component({
  imports: [RouterLink],
  selector: 'app-search-nurses',
  styleUrl: './search-nurses.css',
  templateUrl: './search-nurses.html',
})
export class SearchNurses {

  searchText = '';

  nurses = NURSES;

  onSearch(value: string) {
    this.searchText = value;
  }

  get filteredNurses() {
    const query = this.searchText.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return this.nurses.filter((nurse) => {
      const firstName = nurse.name.split(' ')[0].toLowerCase();
      return firstName === query;
    });
  }
}
