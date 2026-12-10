// Payment details shown at checkout. The owner may change these; the QR image
// is expected at public/payment-qr.jpg and a placeholder shows until it exists.
export const PAYMENT_DETAILS = {
  qrSrc: '/payment-qr.jpg',
  upiId: 'sanjathsingh-2@okaxis',
  payeeName: 'Hazari Sanjath Singh',
} as const

export const PAYMENT_QR_PLACEHOLDER_SRC = '/payment-qr-placeholder.svg'
