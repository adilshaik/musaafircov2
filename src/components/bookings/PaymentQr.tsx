'use client'

import { useState } from 'react'
import Image from 'next/image'

interface PaymentQrProps {
  src: string
  placeholderSrc: string
  payeeName: string
}

const QR_SIZE = 256

export default function PaymentQr({ src, placeholderSrc, payeeName }: PaymentQrProps) {
  const [missing, setMissing] = useState(false)

  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="w-full max-w-73 rounded-3xl bg-linear-to-br from-sunset/40 via-sunset/10 to-forest/20 p-1.5 shadow-glow">
        <div className="rounded-[1.25rem] bg-white p-3">
          <Image
            src={missing ? placeholderSrc : src}
            alt={missing ? 'Payment QR code coming soon' : `UPI QR code for ${payeeName}`}
            width={QR_SIZE}
            height={QR_SIZE}
            unoptimized
            priority
            onError={() => setMissing(true)}
            className="aspect-square h-auto w-full rounded-xl"
          />
        </div>
      </div>
      <figcaption className="text-center text-sm text-stone">
        {missing ? 'QR coming soon. Please pay using the UPI ID below.' : 'Scan with any UPI app'}
      </figcaption>
    </figure>
  )
}
