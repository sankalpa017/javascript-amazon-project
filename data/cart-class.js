import {findDeliveryOption} from './deliveryOptions.js';

class Cart {

  cartItems;
  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadCart();
  }   

  #loadCart() {
  this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) ||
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
  }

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
  }

  saveToLocalStorage() {
  localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  removeCartItem(productId) {
    this.cartItems = this.cartItems.filter((cartItem) => {
      if (productId === cartItem.productId) {
        return false;
      } else {
        return true;
      }
    }),
    this.saveToLocalStorage();
  }

  calculateCartQuantity() {
    let cartQuantity = 0;

    this.cartItems.forEach((item) => {
      cartQuantity += item.quantity;
    })

    return cartQuantity;
  }

  updateCartQuantity(productId, quantity) {
    let matchedItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchedItem = cartItem;
      }   
    })

    matchedItem.quantity = quantity;
    this.saveToLocalStorage();
  }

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

}

const cart = new Cart('cart-class');
const businessCart = new Cart('cart-business');


console.log(cart);
console.log(businessCart);














