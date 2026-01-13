import formatCurrency from '../../scripts/utils/money.js';

describe('Test suite: FormatCurrency', () => {
  it('formats currency to dollar', () => {
    expect(formatCurrency(2095)).toMatch('20.95');
  })

  it('works with zero', () => {
    expect(formatCurrency(0)).toMatch('0.00');
  })

  it('rounds to nearest cent', () => {
    expect(formatCurrency(2000.5)).toMatch('20.01');
  })

  it('rounds down to nearest cent', () => {
    expect(formatCurrency(2000.4)).toMatch('20.00');
  })

  it('works with negative number', () => {
    expect(formatCurrency(-1935)).toMatch('-19.35');
  })
})