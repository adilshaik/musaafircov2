import Image from 'next/image'
import { cn } from '@/lib/utils'

interface AvatarProps {
  name?: string | null
  email?: string | null
  image?: string | null
  size?: number
  className?: string
}

function getInitial(name?: string | null, email?: string | null): string {
  const source = name?.trim() || email?.trim() || '?'
  return source.charAt(0).toUpperCase()
}

export default function Avatar({
  name,
  email,
  image,
  size = 36,
  className,
}: AvatarProps) {
  if (image) {
    return (
      <Image
        src={image}
        alt=""
        width={size}
        height={size}
        className={cn('rounded-full object-cover', className)}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-sunset text-sm font-semibold text-white',
        className
      )}
    >
      {getInitial(name, email)}
    </span>
  )
}
