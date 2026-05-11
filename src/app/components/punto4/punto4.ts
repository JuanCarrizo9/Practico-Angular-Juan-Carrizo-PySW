import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Inscripcion, InscripcionService } from '../../services/inscripcion';


@Component({
  selector: 'app-punto4',
  imports: [CommonModule, FormsModule],
  templateUrl: './punto4.html',
  styleUrl: './punto4.css',
})
export class Punto4  implements OnInit{

    nuevaInscripcion: any = {
      dni: '',
      precio: null,
      categoriaAlumno: '',
      fechaInscripcion: '',
      email: '',
      curso: ''
    };

    precioCalculado: number | null = null;
    listaInscripciones: Inscripcion[] = [];

    constructor(private inscripcionService: InscripcionService){};

    ngOnInit(): void {
        this.actualizarTabla();
    }

    calcularDescuento(): void {
      const precio = this.nuevaInscripcion.precio;
      const categoria = Number(this.nuevaInscripcion.categoriaAlumno);

      if (precio > 0 && categoria){
        let descuento = 0;

        if (categoria === 1){
          descuento = 0.35;
        }else if (categoria ===2){
          descuento = 0.50;
        }else if (categoria == 3){
          descuento = 0;
        }

        this.precioCalculado = precio - (precio * descuento);
      } else {
        this.precioCalculado = null;
      }
    }

    registrarInscripcion(): void{
      if(!this.nuevaInscripcion.dni || !this.precioCalculado){
        alert('Por favor, completar todos los campos para continuar.');
        return;
      }

      const inscripcionFinal: Inscripcion ={
        dni: this.nuevaInscripcion.dni,
        precio: this.nuevaInscripcion.precio,
        categoriaAlumno: Number(this.nuevaInscripcion.categoriaAlumno),
        fechaInscripcion: this.nuevaInscripcion.fechaInscripcion,
        email: this.nuevaInscripcion.email,
        curso: this.nuevaInscripcion.curso,
        precioTotal: this.precioCalculado
      };

      this.inscripcionService.agregarInscripcion(inscripcionFinal);

      this.nuevaInscripcion = { dni: '', precio: null, categoriaAlumno: '', fechaInscripcion: '', email: '', curso: '' };
      this.precioCalculado = null;

      this.actualizarTabla();
    }

    actualizarTabla(): void{
      this.listaInscripciones = this.inscripcionService.obtenerInscripciones();
    }

}
