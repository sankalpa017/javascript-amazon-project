import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import {renderCheckoutHeader} from './checkout/checkoutHeader.js'
// import '../data/cart-class.js';
// import '../data/car.js';
// import '../data/backend-practice.js';
import {loadProducts, loadProductsFetch} from '../data/products.js'
import {loadCartFetch} from '../data/cart.js'
 
async function loadPage() {
  try{

    await Promise.all([
      loadProductsFetch(),
      loadCartFetch()
    ])

    // throw 'error1';
    //await loadProductsFetch();

    //loadCartFetch();
    /*
    const value = await new Promise((resolve, reject) => {
      // throw 'error2';
      loadCart(() => {
        // reject('error3')
        resolve('value3')
      })
    }).catch(() => {
      console.log('Error');
    })*/

    renderOrderSummary();
    renderPaymentSummary();
  } catch (error) {
    console.log('Unexpected error. Please try again later.')
  }
}

loadPage();


/*
Promise.all([
  loadProductsFetch(),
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
*/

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



