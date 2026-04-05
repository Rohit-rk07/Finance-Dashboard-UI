export function formatCurrency(amount: number) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatSignedCurrency(amount: number) {
  const sign = amount < 0 ? '-' : '+'
  return `${sign}${formatCurrency(Math.abs(amount))}`
}
