import GoogleMark from '@/components/auth/GoogleMark'
import GoogleSubmit from '@/components/auth/GoogleSubmit'
import { googleSignInAction } from '@/lib/auth/actions'

interface GoogleButtonProps {
  callbackUrl: string
}

export default function GoogleButton({ callbackUrl }: GoogleButtonProps) {
  return (
    <form action={googleSignInAction.bind(null, callbackUrl)}>
      <GoogleSubmit icon={<GoogleMark />} />
    </form>
  )
}
