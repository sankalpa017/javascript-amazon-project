import {cart, removeCartItem, calculateCartQuantity, updateCartQuantity, updateDeliveryId} from '../../data/cart.js';
import {findProduct} from '../../data/products.js';
import formatCurrency from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions, calculateDeliveryDate} from '../../data/deliveryOptions.js';
import {renderPaymentSummary} from './paymentSummary.js';
import {renderCheckoutHeader} from './checkoutHeader.js';

export function renderOrderSummary() {
  let cartHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matchedItem = findProduct(productId);

    const {deliveryId} = cartItem;

    let deliveryOption;
    deliveryOptions.forEach((option) => {
      if (option.id === deliveryId) {
        deliveryOption = option;
      }
    })

    const dateString = calculateDeliveryDate(deliveryOption);

    cartHTML += `
    <div class="js-cart-item-container-${productId} js-cart-item-container cart-item-container">
      <div class="delivery-date">
        Delivery date: ${dateString}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchedItem.image}">

        <div class="cart-item-details">
          <div class="js-product-name-${matchedItem.id} product-name">
            ${matchedItem.name}
          </div>
          <div class="js-product-price-${matchedItem.id} product-price">
            $${formatCurrency(matchedItem.priceCents)}
          </div>
          <div class="js-product-quantity-${matchedItem.id} product-quantity">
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
            <span class="delete-quantity-link link-primary js-delete-quantity-link js-delete-quantity-link-${productId}" data-product-id="${productId}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          ${generateDeliveryOptionsHTML(matchedItem, cartItem)}
        </div>
      </div>
    </div>
    `;
  })

  document.querySelector('.js-order-summary').innerHTML = cartHTML;

  function generateDeliveryOptionsHTML(matchedItem, cartItem) {
    let generatedHTML = '';

    deliveryOptions.forEach((option) => {
      const dateString = calculateDeliveryDate(option);
      const costString = option.priceCents === 0 
        ? 'FREE '
        : `$${formatCurrency(option.priceCents)}-`
      
      const isChecked = option.id === cartItem.deliveryId
        ? true
        : false;
      generatedHTML += 
        `
        <div class="js-delivery-option-${matchedItem.id}-${option.id} js-delivery-option delivery-option" data-product-id="${matchedItem.id}" data-delivery-id="${option.id}">
          <input class="js-delivery-option-input-${matchedItem.id}-${option.id}" type="radio" 
            ${isChecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchedItem.id}"
          >
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${costString}Shipping
            </div>
          </div>
        </div>
        `   
    });

    return generatedHTML;
  }

  document.querySelectorAll('.js-delete-quantity-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
      const {productId} = link.dataset;
      
      removeCartItem(productId);
      renderOrderSummary();
      renderPaymentSummary();
      renderCheckoutHeader();
    })
  })
  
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
          renderOrderSummary();
          renderPaymentSummary();
          renderCheckoutHeader();
        } else {
          alert('Please provide a valid quantity');
        }
      });
  }) 
  
  document.querySelectorAll('.js-delivery-option')
    .forEach((deliveryOption) => {
      const {productId, deliveryId} = deliveryOption.dataset;
      deliveryOption.addEventListener('click', () => {
        updateDeliveryId(productId, deliveryId);
        renderOrderSummary();
        renderPaymentSummary();
      })
    })
}

