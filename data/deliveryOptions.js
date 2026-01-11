import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export const deliveryOptions = [
  {
    id: '1',
    days: 7,
    priceCents: 0
  },
  {
    id: '2',
    days: 3,
    priceCents: 499
  },
  {
    id: '3',
    days: 1,
    priceCents: 999
  }
];

export function findDeliveryOption(deliveryId) {
  let matchedOption;

  deliveryOptions.forEach((deliveryOption) => {
    if (deliveryId === deliveryOption.id) {
      matchedOption = deliveryOption;
    }
  })

  return matchedOption;
}

export function calculateDeliveryDate(deliveryOption) {
  const today = dayjs();
  let days = deliveryOption.days;
  let deliveryDate = today;
  while (days > 0) {
    const day = deliveryDate.add(1, 'day').format('dddd').toLowerCase();
    if (day === 'saturday' || day === 'sunday') {
      deliveryDate = deliveryDate.add(1, 'day');
      continue;
    } else {
      deliveryDate = deliveryDate.add(1, 'day');
      days--;
    }
  }
  const dateString = deliveryDate.format('dddd, MMMM D');
  return dateString;
}