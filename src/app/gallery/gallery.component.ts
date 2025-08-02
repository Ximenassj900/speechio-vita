import { Component } from '@angular/core';
import { CartService } from '../../app/src/app/services/cart.service';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  productos = [
    { 
      id: 1,
      nombre: 'Espejo para Hogar o Departamentos', 
      imagen: 'img/o.jpeg', 
      precio: 69900,
      precioMensual: 5825,
      rating: 5,
      caracteristicas: [
        'REQUIERE INSTALACIÓN',
        'MÁS DE 500 RUTINAS INTEGRADAS',
        'ENVÍOS A TODO MÉXICO',
        '2 AÑOS DE GARANTÍA',
        'APLICACIÓN GRATUITA DE POR VIDA',
        'ENTREGAS EN TODO MÉXICO 🚚'
      ]
    },
    { 
      id: 2,
      nombre: 'Espejo para Gimnasios o Espacios Amplios', 
      imagen: 'img/e.jpeg', 
      precio: 89900,
      precioMensual: 7491,
      rating: 5,
      caracteristicas: [
        'REQUIERE INSTALACIÓN',
        'MÁS DE 500 RUTINAS INTEGRADAS',
        'ENVÍOS A TODO MÉXICO',
        '3 AÑOS DE GARANTÍA',
        'APLICACIÓN GRATUITA DE POR VIDA',
        'ENTREGAS EN TODO MÉXICO 🚚'
      ]
    },
    { 
      id: 3,
      nombre: 'Tapete Generador de Energía', 
      imagen: 'img/s.jpeg', 
      precio: 29900,
      precioMensual: 2491,
      rating: 4,
      caracteristicas: [
        'HASTA 150KG DE RESISTENCIA',
        'NO REQUIERE INSTALACIÓN',
        'GENERACIÓN DE ENERGÍA LIMPIA',
        'ENVÍOS A TODO MÉXICO',
        '1 AÑO DE GARANTÍA',
        'ENTREGAS EN TODO MÉXICO 🚚'
      ]
    }
  ];

  constructor(private cartService: CartService) {}

  agregarAlCarrito(producto: any): void {
    const productoCarrito = {
      id: producto.id,
      name: producto.nombre,
      price: producto.precio,
      image: producto.imagen,
      monthlyPayment: producto.precioMensual
    };

    this.cartService.addToCart(productoCarrito);
    
  }


  getStars(rating: number): string {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  }


  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  }
}