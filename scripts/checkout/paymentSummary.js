import {cart} from '../../data/cart.js';
import {findProduct} from '../../data/products.js';
import {findDeliveryOption} from '../../data/deliveryOptions.js';
import formatCurrency from '../utils/money.js';


export function renderPaymentSummary() {
  let itemsCostCents = 0;
  let deliveryCostCents = 0;
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const product = findProduct(productId);
    const deliveryId = cartItem.deliveryId;
    const deliveryOption = findDeliveryOption(deliveryId);
    itemsCostCents += cartItem.quantity * product.priceCents;
    deliveryCostCents += deliveryOption.priceCents;
    cartQuantity += cartItem.quantity;
  })

  const totalBeforeTaxCents = itemsCostCents + deliveryCostCents;

  const taxCents = totalBeforeTaxCents * 0.1;

  const totalCostCents = totalBeforeTaxCents + taxCents;



  document.querySelector('.js-payment-summary').innerHTML =
  `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${cartQuantity}):</div>
      <div class="js-payment-summary-money payment-summary-money">
        $${formatCurrency(itemsCostCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="js-delivery-cost payment-summary-money">
        $${formatCurrency(deliveryCostCents)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalBeforeTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">
        $${formatCurrency(taxCents)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="js-total-cost payment-summary-money">
        $${formatCurrency(totalCostCents)}
      </div>
    </div>

    <button class="place-order-button button-primary">
      Place your order
    </button>
  `
}
