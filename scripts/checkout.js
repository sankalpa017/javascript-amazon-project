import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import {renderCheckoutHeader} from './checkout/checkoutHeader.js'
// import '../data/cart-class.js';
// import '../data/car.js';
// import '../data/backend-practice.js';
import {loadProducts} from '../data/products.js'
import {loadCart} from '../data/cart.js'
 

Promise.all([
  new Promise((resolve) => {
    loadProducts(() => {
      resolve('value1');
    })
  }),
  new Promise((resolve) => {
    loadCart(() => {
      resolve('value2');;
    })
  })
]).then((values) => {
  console.log(values);
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
})

/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve();
  })
}).then(() => {
  return new Promise((resolve) => {
    loadCart(() => {
      resolve();;
    })
  })
}).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
});
*/



/*
Using Callbacks

loadProducts(() => {
  loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();
  }) 
});
*/



