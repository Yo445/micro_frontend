import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  movies: any[] = [
    {
      id:1,
      title:'superman',
      poster: 'https://m.media-amazon.com/images/I/51NiGlapXlL._AC_.jpg'
    },
    {
      id:2,
      title:'spiderman',
      poster: 'https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg'
    },
    {
      id:3,
      title:'batman',
      poster: 'https://m.media-amazon.com/images/I/51K8ouYrHeL._AC_.jpg'
    },
    {
      id:4,
      title:'ironman',
      poster: 'https://m.media-amazon.com/images/I/41+eK8zBwQL._AC_.jpg'
    }
  ];

  checkAvailability = (id: number) => {}
}
