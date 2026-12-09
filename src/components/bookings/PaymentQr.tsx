'use client'

import { useState } from 'react'
import Image from 'next/image'

interface PaymentQrProps {
  src: string
  placeholderSrc: string
  payeeName: string
}

const QR_SIZE = 240

export default function PaymentQr({ src, placeholderSrc, payeeName }: PaymentQrProps) {
  const [missing, setMissing] = useState(false)

  return (
    <figure className="flex flex-col items-center gap-2">
      <Image
        src={missing ? placeholderSrc : src}
        alt={missing ? 'Payment QR code coming soon' : `UPI QR code for ${payeeName}`}
        width={QR_SIZE}
        height={QR_SIZE}
        unoptimized
        onError={() => setMissing(true)}
        className="rounded-2xl border border-stone/20 bg-white"
      />
      {missing && (
        <figcaption className="text-xs text-stone">
          QR coming soon. Please pay using the UPI ID below.
        </figcaption>
      )}
    </figure>
  )
}
