import {cart, addToCart, calculateCartQuantity} from '../data/cart.js';
import {products, loadProducts} from '../data/products.js'

loadProducts(renderHomePage);

function renderHomePage() {
  let productsHTML = '';

  products.forEach((product) => {
    productsHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">${product.name}</div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src=${product.generateRatingUrl()}>
          <div class="product-rating-count link-primary">${product.rating.count}</div>
        </div>

        <div class="product-price">${product.generatePrice()}</div>

        <div class="product-quantity-container">
          <select class="js-quantity-selector-${product.id}">
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        ${product.generateExtraInfoHTML()}

        <div class="product-spacer"></div>

        <div class="js-added-to-cart-${product.id} added-to-cart">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="js-add-to-cart-button add-to-cart-button button-primary" data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;
  });

  document.querySelector(".js-products-grid")
  .innerHTML = productsHTML;

  document.querySelectorAll('.js-add-to-cart-button')
    .forEach((button) => {
      button.addEventListener("click", () => {
        const {productId} = button.dataset;
        const quantity = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
        addToCart(productId, quantity);
        displayAddedToCart(productId);
        updateHeaderCartQuantity();
      });
  });

  let timeoutIds = {};

  function displayAddedToCart(productId) {
    const displayElement = document.querySelector(`.js-added-to-cart-${productId}`);
    
    displayElement.classList.add('added-to-cart-on');

    if (timeoutIds[productId]) {
      clearTimeout(timeoutIds[productId]);
    }
    
    timeoutIds[productId] = setTimeout(() => {
      displayElement.classList.remove('added-to-cart-on')
      delete timeoutIds[productId];
    }, 2000);
  }

  function updateHeaderCartQuantity() {
    const cartQuantity = calculateCartQuantity();

    document.querySelector('.cart-quantity').innerHTML = cartQuantity;
  }

  updateHeaderCartQuantity();
};

renderHomePage();



