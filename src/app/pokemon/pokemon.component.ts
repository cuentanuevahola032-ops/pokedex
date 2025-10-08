import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pokemon',
  templateUrl: './pokemon.component.html',
  styleUrls: ['./pokemon.component.css']
})
export class PokemonComponent implements OnInit {
  pokemons: any[] = [];
  query: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 10;
  filteredList: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons() {
    const urls = [];
    for (let i = 1; i <= 50; i++) {
      urls.push(this.http.get(`https://pokeapi.co/api/v2/pokemon/${i}`));
    }

    Promise.all(urls.map(req => req.toPromise())).then((data: any) => {
      this.pokemons = data;
      this.filteredList = this.pokemons.slice(0, this.itemsPerPage);
    });
  }

  searchPokemon() {
    const id = Number(this.query);
    if (!isNaN(id)) {
      this.filteredList = this.pokemons.filter(p => p.id === id);
      this.currentPage = 1;
    } else {
      // Si el campo está vacío o no es un número, mostrar todos
      this.filteredList = this.pokemons.slice(0, this.itemsPerPage);
    }
  }

  get filtered(): any[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredList.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredList.length / this.itemsPerPage);
  }

  get pages(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  getPokemonTypes(pokemon: any): string {
    return pokemon.types.map((t: any) => t.type.name).join(', ');
  }
}
