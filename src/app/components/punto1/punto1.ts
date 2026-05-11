import { Component } from '@angular/core';

interface Evento{
  nombre: string,
  descripcion: string,
  imagen: string
}

@Component({
  selector: 'app-punto1',
  imports: [],
  templateUrl: './punto1.html',
  styleUrl: './punto1.css',
})
export class Punto1 {

  eventos: Evento[] = [
    {
      nombre: 'Taller de Futsal',
      descripcion: 'Veni a jugar futsal 2 dias a la semana en la UNJu',
      imagen: 'assets/futsal.jpg'
    },
    {
      nombre: 'Taller de Basket',
      descripcion: 'Te gusta el baloncesto? Veni 3 dias a la semana a jugar con tus amigos a la UNJu!',
      imagen: 'assets/basket.avif'
    },
    {
      nombre: 'Torneo de Rocket League',
      descripcion: 'Te gustan los autos y el futbol? Competi con tus amigos en un torneo organizado por la UNJu',
      imagen: 'assets/rocket2.jpg'
    }
  ];

  indiceActual = 0;

  siguiente(): void {
    if(this.indiceActual < this.eventos.length -1) {
      this.indiceActual++;
    } else {
      this.indiceActual = 0;
    }
  }

  anterior(): void {
    if(this.indiceActual > 0) {
      this.indiceActual--;
    } else {
      this.indiceActual = this.eventos.length -1;
    }
  }
}
