import { Injectable } from '@angular/core';

export interface Inscripcion {
  dni: string;
  precio: number;
  categoriaAlumno: number;
  fechaInscripcion: string;
  email: string;
  curso: string;
  precioTotal: number;
}

@Injectable({
  providedIn: 'root',
})
export class InscripcionService {

  private inscripciones: Inscripcion[] = [];

  constructor(){};

  agregarInscripcion(inscripcion: Inscripcion): void {
    this.inscripciones.push(inscripcion);
  }

  obtenerInscripciones(): Inscripcion[]{
    return this.inscripciones;
  }
}
