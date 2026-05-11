import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Carta {
  id:number;
  valor: string;
  volteada: boolean;
  encontrada: boolean;
}

@Component({
  selector: 'app-punto3',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css',
})
export class Punto3 implements OnInit {

  cartas: Carta[] = [];

  mostrarModal: boolean = false;
  tituloModal: string = '';
  mensajeModal: string = '';
  esVictoria: boolean = false;

  juegoIniciado: boolean = false;
  intentarHabilitado: boolean = false

  intentosMaximos: number = 10;
  intentosRestantes: number = 10;
  paresEncontrados: number = 10;

  cartasSeleccionadas: Carta[] = [];

  constructor(private cdr: ChangeDetectorRef) {}
  
  ngOnInit(): void {
    this.iniciarJuego();
    this.juegoIniciado = false;   
  }

  escudos: string[] = [
    'assets/river.png',
    'assets/boca.png',
    'assets/rojo.png',
    'assets/racing.png',
    'assets/san_lorenzo.png',
    'assets/huracan.png'

  ];
  
  iniciarJuego(): void{
    this.juegoIniciado = true;
    this.intentosRestantes = this.intentosMaximos;
    this.paresEncontrados = 0;
    this.cartasSeleccionadas = [];
    this.intentarHabilitado = false;
    
    let pares = [...this.escudos, ...this.escudos]
    
    pares.sort(() => Math.random() - 0.5);
    
    this.cartas = pares.map((imagen, index) => {
      return{
        id:index,
        valor: imagen,
        volteada: false,
        encontrada: false,
      };
    });
  }

  habilitarIntento(): void{
    if(this.intentosRestantes > 0 && this.cartasSeleccionadas.length ===0){
      this.intentarHabilitado=true;
    }
  }

  seleccionarCarta(carta: Carta): void{
    if(!this.intentarHabilitado || this.cartasSeleccionadas.length >= 2 || carta.volteada || carta.encontrada){
      return;
    }

    carta.volteada = true;
    this.cartasSeleccionadas.push(carta);

    if(this.cartasSeleccionadas.length == 2){
      this.intentarHabilitado = false;
      this.compararCartas();
    }
  }

  cerrarModal(): void {
    this.mostrarModal= false;
  }

  compararCartas(): void {
    const carta1 = this.cartasSeleccionadas[0];
    const carta2 = this.cartasSeleccionadas[1];

    if (carta1.valor === carta2.valor) {
      
      carta1.encontrada = true;
      carta2.encontrada = true;
      this.paresEncontrados++;
      this.cartasSeleccionadas = [];

      if (this.paresEncontrados === 6) {
        
        setTimeout(() => {
          this.tituloModal = '¡Gran Victoria!';
          this.mensajeModal = '¡Excelente memoria! Encontraste todos los equipos.';
          this.esVictoria = true;
          this.mostrarModal = true;
          
          this.cdr.detectChanges(); 
        }, 500);
      }
    } else {
      
      this.intentosRestantes--;

      
      setTimeout(() => {
        carta1.volteada = false;
        carta2.volteada = false;
        this.cartasSeleccionadas = [];

        
        if (this.intentosRestantes === 0) {
          this.tituloModal = 'Fin del juego';
          this.mensajeModal = 'Te quedaste sin intentos. ¡Mejor suerte la próxima!';
          this.esVictoria = false;
          this.mostrarModal = true;
          
          
          this.cdr.detectChanges(); 
        }
      }, 1000);
    }
  }
  
  
  

}
