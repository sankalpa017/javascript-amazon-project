import {Product, Clothing, Appliance} from '../../data/products.js';

describe('test suite: Product class', () => {
  it('creates correct product object', () => {
    const prod1 = new Product({
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87
      },
      priceCents: 1090
    })
    expect(prod1.id).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(prod1.generatePrice()).toEqual('$10.90')
    expect(prod1.generateExtraInfoHTML()).toEqual('');
  })
})

describe('test suite: Clothing class', () => {
  it('creates correct clothing object', () => {
    const prod1 = new Clothing({
      id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
      image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
      name: "Adults Plain Cotton T-Shirt - 2 Pack",
      rating: {
        stars: 4.5,
        count: 56
      },
      priceCents: 799,
      type: "clothing",
      sizeChartLink: "images/clothing-size-chart.png"
    })
    
    expect(prod1.id).toEqual("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");
    expect(prod1.generateRatingUrl()).toEqual('images/ratings/rating-45.png');
    expect(prod1.generateExtraInfoHTML()).toContain('Size Chart');
  })
})

describe('test suite: Appliance class', () => {
  it('creates correct appliance object', () => {
    const prod1 = new Appliance({
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197
    },
    priceCents: 1899,
    keywords: [
      "toaster",
      "kitchen",
      "appliances"
    ],
    type: "appliance", 
    instructionsLink: "images/appliance-instructions.png",
    warrantyLink: "images/appliance-warranty.png"
  })

  expect(prod1.id).toEqual('54e0eccd-8f36-462b-b68a-8182611d9add');
  expect(prod1.generateExtraInfoHTML()).toContain('Instructions');
  expect(prod1.generateExtraInfoHTML()).toContain('Warranty');
  });
})