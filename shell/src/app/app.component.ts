import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  movies = [
    { title: 'Inception', year: 2010 },
    { title: 'Interstellar', year: 2014 },
    { title: 'The Dark Knight', year: 2008 },
    { title: 'Dune', year: 2021 }
  ];

  tickets = [
    { movie: 'Inception', seat: 'A12', price: 120 },
    { movie: 'Dune', seat: 'C8', price: 150 }
  ];
}
