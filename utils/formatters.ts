export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount) + ' TL'
}

export function formatDateTR(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function getOrderStatusLabel(status: string): string {
  const map: Record<string, string> = {
    hazirlaniyor: 'Hazırlanıyor',
    kargoda: 'Kargoya Verildi',
    teslim_edildi: 'Teslim Edildi',
    iptal: 'İptal Edildi',
  }
  return map[status] ?? status
}

export function maskCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  return digits.slice(-4) || '0000'
}
