export let cart = []

export function addToCart(productId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    const quantity = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
    matchingItem.quantity += quantity;
  } else {
    const quantity = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
    cart.push({
      productId,
      quantity
    })
  }
}