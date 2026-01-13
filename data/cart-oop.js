import {findDeliveryOption} from './deliveryOptions.js';

const cart = {
  cartItems: undefined,

  loadCart() {
  this.cartItems = JSON.parse(localStorage.getItem('cart-oop')) ||
    [
    {
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryId: '1'
    },
    {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryId: '2'
    }
    ]
  },

  addToCart(productId, quantity=1) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += quantity;
    } else {
      this.cartItems.push({
        productId,
        quantity,
        deliveryId: '1'
      })
    }

    this.saveToLocalStorage();
  },

  saveToLocalStorage() {
  localStorage.setItem('cart-oop', JSON.stringify(this.cartItems));
  },

  removeCartItem(productId) {
    this.cartItems = this.cartItems.filter((cartItem) => {
      if (productId === cartItem.productId) {
        return false;
      } else {
        return true;
      }
    }),
    this.saveToLocalStorage();
  },
  
  calculateCartQuantity() {
    let cartQuantity = 0;

    this.cartItems.forEach((item) => {
      cartQuantity += item.quantity;
    })

    return cartQuantity;
  },

  updateCartQuantity(productId, quantity) {
    let matchedItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchedItem = cartItem;
      }   
    })

    matchedItem.quantity = quantity;
    this.saveToLocalStorage();
  },

  updateDeliveryId(productId, deliveryId) {
    const deliveryOption = findDeliveryOption(deliveryId);
    if (!deliveryOption) {
      return;
    }
    
    let matchedItem;
    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchedItem = cartItem;
      }   
    })

    if (matchedItem) {
      matchedItem.deliveryId = deliveryId;
      this.saveToLocalStorage();
    } else {
      return;
    }
  }

};


cart.loadCart();
cart.addToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
console.log(cart);












