import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../../src/app/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  
  customerData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'credit-card'
  };

  isProcessing = false;
  showSuccess = false;
  currentStep = 1; 

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
    });
  }

  nextStep(): void {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  isStepValid(): boolean {
    switch (this.currentStep) {
      case 1:
        return !!(this.customerData.firstName && 
               this.customerData.lastName && 
               this.customerData.email && 
               this.customerData.phone &&
               this.customerData.address &&
               this.customerData.city);
      case 2:
        return this.customerData.paymentMethod !== '';
      default:
        return true;
    }
  }

  processOrder(): void {
    this.isProcessing = true;
 
    setTimeout(() => {
      this.isProcessing = false;
      this.showSuccess = true;
 
      setTimeout(() => {
        this.cartService.clearCart();

        this.resetCheckout();
        
      
        this.goBackToCart();
      }, 3000);
    }, 2000);
  }

  resetCheckout(): void {
    this.currentStep = 1;
    this.showSuccess = false;
    this.isProcessing = false;
    
 
    this.customerData = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      paymentMethod: 'credit-card'
    };
  }


  getTotalPrice(): number {
    return this.cartService.getTotalPrice();
  }


  getTotalItems(): number {
    return this.cartService.getTotalItems();
  }


  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  }


  goBackToCart(): void {
 
    this.resetCheckout();
    
    
    setTimeout(() => {
      const cartComponent = (window as any).cartComponentInstance;
      if (cartComponent) {
        cartComponent.showCheckout = false;
        cartComponent.isCartOpen = true; 
      } else {
       
        const checkoutOverlay = document.querySelector('.checkout-overlay') as HTMLElement;
        if (checkoutOverlay) {
          checkoutOverlay.style.display = 'none';
          checkoutOverlay.remove(); 
        }
      }
    }, 100);
  }
}