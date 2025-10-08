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
    });
  }

  // Filtro + paginación
  filteredPokemons() {
    let result = this.pokemons;
    if (this.query.trim() !== '') {
      result = result.filter(p =>
        p.name.toLowerCase().includes(this.query.toLowerCase())
      );
    }

    const start = (this.currentPage - 1) * this.itemsPerPage;
    return result.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    const totalItems = this.query
      ? this.pokemons.filter(p =>
          p.name.toLowerCase().includes(this.query.toLowerCase())
        ).length
      : this.pokemons.length;

    return Math.ceil(totalItems / this.itemsPerPage);
  }

  totalPagesArray() {
    return Array(this.totalPages)
      .fill(0)
      .map((_, i) => i + 1);
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  getPokemonTypes(pokemon: any): string {
    return pokemon.types.map((t: any) => t.type.name).join(', ');
  }
}
