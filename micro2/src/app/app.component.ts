import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'micro2';
  movieId: number | null = null;
  availability: any[] = [43, 212, 9, 119, 20, 98];
  availableTickets: number = 0;

  getAvailability() {
    this.availableTickets = this.availability[this.movieId!];
  }
}
