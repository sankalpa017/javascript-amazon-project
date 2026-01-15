import {renderPaymentSummary} from '../../scripts/checkout/paymentSummary.js';
import {loadFromStorage} from '../../data/cart.js';
import {loadProducts, loadProductsFetch} from '../../data/products.js';

describe('test suite: renderPaymentSummary', () => {
  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    })
  })

  beforeEach(() => {
    document.querySelector('.js-test-container').innerHTML =
    `
      <div class="js-payment-summary"></div>
    `
    const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
    const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
      {
        productId: product1,
        quantity: 2,
        deliveryId: '1'
      },
      {
        productId: product2,
        quantity: 1,
        deliveryId: '2'
      }
      ]);
    });
    loadFromStorage();
    renderPaymentSummary();
  })

  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = '';
  })

  it('displays cost details', () => {
    expect(document.querySelector('.js-payment-summary-money').innerText).toEqual('$42.75');
    expect(document.querySelector('.js-delivery-cost').innerText).toEqual('$4.99');
    expect(document.querySelector('.js-total-cost').innerText).toEqual('$52.51');
  })
})