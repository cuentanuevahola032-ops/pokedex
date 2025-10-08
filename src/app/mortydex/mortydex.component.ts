import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-mortydex',
  templateUrl: './mortydex.component.html',
  styleUrls: ['./mortydex.component.css']
})
export class MortydexComponent implements OnInit {
  characters: any[] = [];
  query: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.http.get<any>(`https://rickandmortyapi.com/api/character/?page=${this.currentPage}`)
      .subscribe(res => {
        this.characters = res.results;
        this.totalPages = res.info.pages;
      });
  }

  filteredCharacters(): any[] {
    return this.characters.filter(c =>
      c.name.toLowerCase().includes(this.query.toLowerCase())
    );
  }

  totalPagesArray(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadCharacters();
  }
}
