import { Component } from '@angular/core';

interface Producto {
  nombre: string,
  descripcion: string,
  imagen: string,
  precio: number;
}

@Component({
  selector: 'app-punto2',
  imports: [],
  templateUrl: './punto2.html',
  styleUrl: './punto2.css',
})
export class Punto2 {

  listaProductos: Producto[] = [
    {
      nombre: 'Samsung A17 5G',
      descripcion: '256GB de memoria interna, 8GB de RAM, Camara de 50mpx',
      imagen: 'assets/Samsung-Galaxy-A17.webp',
      precio: 390000
    },
    {
      nombre: 'Moto G15',
      descripcion: '128GB de memoria interna, 4GB de RAM, Camara de 50mpx',
      imagen: 'assets/Motorola-Moto-G15-Naranja-FIFA.webp',
      precio: 260000
    },
    {
      nombre: 'Xiaomi Redmi 14C',
      descripcion: '128GB de memoria interna, 4GB de RAM, Camara de 50MP',
      imagen: 'assets/xiaomi-redmi-14c.webp',
      precio: 230000
    },
    {
      nombre: 'Huawei Mate 80 Pro',
      descripcion: '512GB de memoria interna, 16GB de RAM, Camara de 50+40+40MP',
      imagen: 'assets/xiaomi-redmi-14c.webp',
      precio: 2300000
    },
    {
      nombre: 'iPhone 17 Pro',
      descripcion: '512GB de memoria interna, 12GB de RAM, Camara de 58+48+48MP',
      imagen: 'assets/Iphone-17-Pro.webp',
      precio: 3600000
    },
    {
      nombre: 'OPPO A5 Pro 5G',
      descripcion: '256GB de memoria interna, 8GB de RAM, Camara de 50+2MP',
      imagen: 'assets/Oppo-A5-pro.webp',
      precio: 629000
    }
    
  ]

  carrito: Producto[] = [];

  agregarAlCarrito(producto: Producto): void {
    this.carrito.push(producto);
    console.log('Producto agregado:', producto.nombre);
  }

  calcularTotal(): number {
    let total = 0;
    for (let i = 0; i < this.carrito.length; i++) {
      total += this.carrito[i].precio;
    }
    return total;
  }

}
