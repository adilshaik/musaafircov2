import AuthSkeleton from '@/components/auth/skeletons/AuthSkeleton'

export default function SignInLoading() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading</span>
      <AuthSkeleton />
    </div>
  )
}
