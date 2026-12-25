export type FieldRule = (value: string) => string | null

export const validators = {
  required: (label: string): FieldRule => (val) =>
    val.trim().length > 0 ? null : `${label} alanı zorunludur.`,
  email: (): FieldRule => (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? null : 'Geçerli bir e-posta adresi giriniz.',
  minLength: (min: number, label: string): FieldRule => (val) =>
    val.trim().length >= min ? null : `${label} en az ${min} karakter olmalıdır.`,
  phoneTR: (): FieldRule => (val) => {
    const digits = val.replace(/\D/g, '')
    return digits.length >= 10 && digits.length <= 12 ? null : 'Geçerli bir telefon numarası giriniz (ör. 05XX XXX XX XX).'
  },
  cardNumber: (): FieldRule => (val) => {
    const digits = val.replace(/\D/g, '')
    return digits.length === 16 ? null : 'Kart numarası 16 haneli olmalıdır.'
  },
  expiry: (): FieldRule => (val) =>
    /^(0[1-9]|1[0-2])\/\d{2}$/.test(val.trim()) ? null : 'Son kullanma tarihi AA/YY biçiminde olmalıdır.',
  cvv: (): FieldRule => (val) =>
    /^\d{3,4}$/.test(val.trim()) ? null : 'CVV 3 veya 4 rakam olmalıdır.',
}

export function useFormValidation<T extends Record<string, string>>(
  values: T,
  rules: Partial<Record<keyof T, FieldRule[]>>
) {
  const errors = reactive<Record<string, string>>({})

  function validateField(field: keyof T): boolean {
    const fieldRules = rules[field] ?? []
    const val = values[field] ?? ''
    for (const rule of fieldRules) {
      const msg = rule(val)
      if (msg) {
        errors[String(field)] = msg
        return false
      }
    }
    errors[String(field)] = ''
    return true
  }

  function validateAll(): boolean {
    let valid = true
    for (const key of Object.keys(rules) as Array<keyof T>) {
      if (!validateField(key)) {
        valid = false
      }
    }
    return valid
  }

  function clearErrors() {
    for (const key of Object.keys(errors)) {
      errors[key] = ''
    }
  }

  return {
    errors,
    validateField,
    validateAll,
    clearErrors,
  }
}
