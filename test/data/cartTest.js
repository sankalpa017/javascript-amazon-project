import {addToCart, cart, loadFromStorage, removeCartItem, updateDeliveryId} from '../../data/cart.js';

describe('test suite: addToCart', () => {
  const productId = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  beforeEach(() => {
    spyOn(localStorage, 'setItem');
  });

  it('adds an existing item to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: productId,
        quantity: 1,
        deliveryId: '1'
      }]);
    });
    loadFromStorage();

    addToCart(productId);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productId);
    expect(cart[0].quantity).toEqual(2);
    expect(cart[0].deliveryId).toEqual('1');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
        productId: productId,
        quantity: 2,
        deliveryId: '1'
      }]))
  })

  it('adds a new item to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryId).toEqual('1');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryId: '1'
      }]))
  })
})

describe('test suite: removeCartItem', () => {
  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  beforeEach(() => {
    spyOn(localStorage, 'setItem');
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
  });

  it('removes product that is in the cart', () => {
    removeCartItem(product1);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(product2);
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryId).toEqual('2');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: product2,
      quantity: 1,
      deliveryId: '2'
    }]))
  })

  it('does nothing when removing a product not in cart', () => {
    removeCartItem('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual(product1);
    expect(cart[1].productId).toEqual(product2);
    expect(cart[0].quantity).toEqual(2);
    expect(cart[0].deliveryId).toEqual('1');
    expect(cart[1].quantity).toEqual(1);
    expect(cart[1].deliveryId).toEqual('2');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([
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
      ]))
  })
});

describe('test suite: updateDeliveryId', () => {
  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  beforeEach(() => {
    spyOn(localStorage, 'setItem');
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
  })

  it('updates delivery id', () => {
    updateDeliveryId(product1, '3');
    expect(cart[0].deliveryId).toEqual('3');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([
      {
        productId: product1,
        quantity: 2,
        deliveryId: '3'
      },
      {
        productId: product2,
        quantity: 1,
        deliveryId: '2'
      }
      ]))
  })

  it('does nothing for item not in the cart', () => {
    updateDeliveryId('83d4ca15-0f35-48f5-b7a3-1ea210004f2e', '3');
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  })

  it('does nothing for a deliveryId that donot exist', () => {
    updateDeliveryId(product1, '4')
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  })
})