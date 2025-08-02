import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../../src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  isCartOpen = false;
  showNotification = false;
  showCheckout = false;
  private isInitialLoad = true;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    (window as any).cartComponentInstance = this;
    
    this.cartService.cart$.subscribe(items => {
      
      if (!this.isInitialLoad && items.length > this.cartItems.length) {
        this.showAddedNotification();
      }
      
      this.cartItems = items;
      
      if (this.isInitialLoad) {
        this.isInitialLoad = false;
      }
    });
  }

  showAddedNotification(): void {
    this.showNotification = true;
    setTimeout(() => {
      this.showNotification = false;
    }, 3000);
  }

  toggleCart(): void {
    this.isCartOpen = !this.isCartOpen;
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  getTotalItems(): number {
    return this.cartService.getTotalItems();
  }

  getTotalPrice(): number {
    return this.cartService.getTotalPrice();
  }

  proceedToCheckout(): void {
    this.isCartOpen = false;
    this.showCheckout = true;
  }

  closeCheckout(): void {
    this.showCheckout = false;
  }

  resetAndCloseCheckout(): void {
    this.showCheckout = false;
  
    setTimeout(() => {
      this.showCheckout = false;
    }, 10);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  }
}