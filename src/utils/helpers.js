export function formatCurrency(amount, currency = 'USD', locale = 'en-US') {
  const value = Number(amount) || 0
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value)
}

export function clampNumber(value, min, max) {
  const num = Number(value)
  if (Number.isNaN(num)) return min
  return Math.min(Math.max(num, min), max)
}

export function calcSubtotal(cartItems) {
  if (!Array.isArray(cartItems)) return 0
  return cartItems.reduce((sum, item) => {
    const price = Number(item?.price) || 0
    const quantity = Number(item?.quantity) || 0
    return sum + price * quantity
  }, 0)
}

export function calcTax(subtotal, taxRate = 0.1) {
  const rate = Number(taxRate)
  const safeRate = Number.isFinite(rate) ? rate : 0.1
  return (Number(subtotal) || 0) * safeRate
}

export function calcTotal(subtotal, taxAmount) {
  return (Number(subtotal) || 0) + (Number(taxAmount) || 0)
}

