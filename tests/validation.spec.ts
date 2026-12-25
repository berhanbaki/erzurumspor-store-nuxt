import { describe, expect, it } from 'vitest'
import { validators } from '../composables/useFormValidation'

describe('form validators', () => {
  it('validates required and email rules', () => {
    expect(validators.required('Ad')('')).not.toBeNull()
    expect(validators.required('Ad')('Berhan')).toBeNull()
    expect(validators.email()('hatali-mail')).not.toBeNull()
    expect(validators.email()('test@dadasstore.com')).toBeNull()
  })

  it('validates card number, expiry and cvv', () => {
    expect(validators.cardNumber()('4242 4242 4242 4242')).toBeNull()
    expect(validators.cardNumber()('1234')).not.toBeNull()
    expect(validators.expiry()('12/28')).toBeNull()
    expect(validators.expiry()('15/28')).not.toBeNull()
    expect(validators.cvv()('123')).toBeNull()
  })
})
