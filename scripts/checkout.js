import {cart, removeCartItem, calculateCartQuantity, updateCartQuantity} from '../data/cart.js';
import {products, findProduct} from '../data/products.js';
import {formatCurrency} from './utils/money.js';

function renderCartSummary() {
  let cartHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matchedItem = findProduct(productId);

    cartHTML += `
    <div class="js-cart-item-container-${productId} cart-item-container">
      <div class="delivery-date">
        Delivery date: Tuesday, June 21
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchedItem.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchedItem.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchedItem.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label">${cartItem.quantity}</span>
            </span>
            <span class="js-update-quantity-link update-quantity-link link-primary" data-product-id="${productId}">
              Update
            </span>
            <input class="js-quantity-input quantity-input" type="number" value="${cartItem.quantity}">
            <span class="js-save-quantity-link save-quantity-link link-primary" data-product-id="${productId}">
              Save
            </span>
            <span class="delete-quantity-link link-primary js-delete-quantity-link" data-product-id="${productId}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          <div class="delivery-option">
            <input type="radio" checked
              class="delivery-option-input"
              name="delivery-option-${matchedItem.id}">
            <div>
              <div class="delivery-option-date">
                Tuesday, June 21
              </div>
              <div class="delivery-option-price">
                FREE Shipping
              </div>
            </div>
          </div>
          <div class="delivery-option">
            <input type="radio"
              class="delivery-option-input"
              name="delivery-option-${matchedItem.id}">
            <div>
              <div class="delivery-option-date">
                Wednesday, June 15
              </div>
              <div class="delivery-option-price">
                $4.99 - Shipping
              </div>
            </div>
          </div>
          <div class="delivery-option">
            <input type="radio"
              class="delivery-option-input"
              name="delivery-option-${matchedItem.id}">
            <div>
              <div class="delivery-option-date">
                Monday, June 13
              </div>
              <div class="delivery-option-price">
                $9.99 - Shipping
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    `;
  })

  document.querySelector('.js-order-summary').innerHTML = cartHTML;

  document.querySelectorAll('.js-delete-quantity-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
      const {productId} = link.dataset;
      
      removeCartItem(productId);
      renderCartSummary();
    })
  })
  
  const cartQuantity = calculateCartQuantity();

  document.querySelector('.js-return-to-home-link').innerHTML = `${cartQuantity} Items`;

  document.querySelectorAll('.js-update-quantity-link')
    .forEach((updateLink) => {
      updateLink.addEventListener('click', () => {
        const {productId} = updateLink.dataset;
        
        document.querySelector(`.js-cart-item-container-${productId}`)
          .classList.add('is-editing-quantity')
      });
    })
    
  document.querySelectorAll('.js-save-quantity-link')
    .forEach((saveLink) => {
      saveLink.addEventListener('click', () => {
        const {productId} = saveLink.dataset;
        
        document.querySelector(`.js-cart-item-container-${productId}`)
          .classList.remove('is-editing-quantity');

        const cartQuantity = Number(document.querySelector('.js-quantity-input').value);

        if (cartQuantity > 0) {
          updateCartQuantity(productId, cartQuantity)
          renderCartSummary();
        } else {
          alert('Please provide a valid quantity');
        }
      });
    })  
}




renderCartSummary();