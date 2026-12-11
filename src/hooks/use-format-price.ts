import { useCallback } from 'react'
import { useTheme } from '@/hooks/use-theme'
import { formatCurrency } from '@/lib/format'

export function useFormatPrice() {
  const { config } = useTheme()

  return useCallback(
    (amount: number) =>
      formatCurrency(
        amount,
        config.brand.currencySymbol,
        config.brand.locale
      ),
    [config.brand.currencySymbol, config.brand.locale]
  )
}
