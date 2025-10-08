import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-mostrar',
  templateUrl: './mostrar.component.html',
  styleUrls: ['./mostrar.component.css']
})
export class MostrarComponent implements OnInit {
  pokemons: any[] = [];
  errorMsg = '';
  loading = false;

  // paginación
  limit = 10;
  currentPage = 1;
  totalPokemons = 0;
  pages: number[] = [];
  visiblePages: number[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(page: number = 1): void {
    this.loading = true;
    this.errorMsg = '';

    const offset = (page - 1) * this.limit;

    this.http.get<any>(`https://pokeapi.co/api/v2/pokemon?limit=${this.limit}&offset=${offset}`)
      .subscribe({
        next: async data => {
          this.totalPokemons = data.count;
          this.pages = Array.from({length: Math.ceil(this.totalPokemons / this.limit)}, (_, i) => i + 1);

          // Para cada Pokémon básico, hacemos otra petición para traer sus detalles
          const details = await Promise.all(
            data.results.map((p: any) => this.http.get<any>(p.url).toPromise())
          );

          this.pokemons = details.map((d: any) => ({
            id: d.id,
            name: d.name,
            image: d.sprites.other['official-artwork'].front_default,
            height: d.height / 10,  // API da decímetros → metros
            weight: d.weight / 10,  // API da hectogramos → kg
            types: d.types.map((t: any) => t.type.name)
          }));

          this.currentPage = page;
          this.setVisiblePages();
          this.loading = false;
        },
        error: () => {
          this.errorMsg = 'Error al cargar los Pokémon';
          this.loading = false;
        }
      });
  }

  setVisiblePages(): void {
    const totalPages = this.pages.length;
    const delta = 2;
    let start = Math.max(1, this.currentPage - delta);
    let end = Math.min(totalPages, this.currentPage + delta);

    if (start > 1 && end < totalPages) {
      this.visiblePages = Array.from({length: end - start + 1}, (_, i) => start + i);
    } else if (start === 1) {
      this.visiblePages = Array.from({length: Math.min(5, totalPages)}, (_, i) => i + 1);
    } else {
      this.visiblePages = Array.from({length: Math.min(5, totalPages)}, (_, i) => totalPages - 4 + i)
        .filter(n => n > 0);
    }
  }

  goToPage(page: number): void {
    if (page !== this.currentPage) {
      this.loadPokemons(page);
    }
  }

  nextPage(): void {
    if (this.currentPage < this.pages.length) {
      this.loadPokemons(this.currentPage + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.loadPokemons(this.currentPage - 1);
    }
  }
}

