import {findDeliveryOption} from './deliveryOptions.js';

export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart')) || [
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

export function addToCart(productId, quantity=1) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({
      productId,
      quantity,
      deliveryId: '1'
    })
  }

  saveToLocalStorage();
}

export function removeCartItem(productId) {
  cart = cart.filter((cartItem) => {
    if (productId === cartItem.productId) {
      return false;
    } else {
      return true;
    }
  })

  saveToLocalStorage();
}   

function saveToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function calculateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((item) => {
    cartQuantity += item.quantity;
  })

  return cartQuantity;
}

export function updateCartQuantity(productId, quantity) {
  let matchedItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchedItem = cartItem;
    }   
  })

  matchedItem.quantity = quantity;
  saveToLocalStorage();
}

export function updateDeliveryId(productId, deliveryId) {
  const deliveryOption = findDeliveryOption(deliveryId);
  if (!deliveryOption) {
    return;
  }
  
  let matchedItem;
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchedItem = cartItem;
    }   
  })

  if (matchedItem) {
    matchedItem.deliveryId = deliveryId;
    saveToLocalStorage();
  } else {
    return;
  }
}

export async function loadCartFetch() {
  try{
    const response = await fetch('https://supersimplebackend.dev/cart');

    const text = await response.text();

    console.log(text);
  } catch (error) {
    console.log('Error loading cart')
  }
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response);
    fun();
  })  

  xhr.addEventListener('error', () => {
    console.log('couldnot load cart')
  })

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}