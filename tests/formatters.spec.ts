import { describe, expect, it } from 'vitest'
import { formatPrice, getOrderStatusLabel, maskCardNumber } from '../utils/formatters'

describe('formatters utils', () => {
  it('formats TRY prices with Turkish locale', () => {
    expect(formatPrice(2500)).toContain('2.500,00')
    expect(formatPrice(2500)).toContain('TL')
  })

  it('maps order status keys to readable Turkish labels', () => {
    expect(getOrderStatusLabel('hazirlaniyor')).toBe('Hazırlanıyor')
    expect(getOrderStatusLabel('teslim_edildi')).toBe('Teslim Edildi')
  })

  it('masks card number keeping only last 4 digits', () => {
    expect(maskCardNumber('4242 4242 4242 9876')).toBe('9876')
  })
})
