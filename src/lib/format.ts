export function formatCurrency(
  amount: number,
  currencySymbol: string,
  locale: string
): string {
  return `${currencySymbol}${amount.toLocaleString(locale)}`
}
