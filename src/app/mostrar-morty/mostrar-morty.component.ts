import { Component, Input } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-mostrar-morty',
  templateUrl: './mostrar-morty.component.html',
  styleUrls: ['./mostrar-morty.component.css']
})
export class MostrarMortyComponent {
  @Input() character: any;
  characters: any[] = [];
  page: number = 1;

  constructor(private http: HttpClient) {
    this.getCharacters();
  }

  getCharacters() {
    this.http
      .get<any>(`https://rickandmortyapi.com/api/character/?page=${this.page}`)
      .subscribe(res => {
        this.characters = res.results.slice(0, 10);
      });
  }

  nextPage() {
    this.page++;
    this.getCharacters();
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.getCharacters();
    }
  }
}
