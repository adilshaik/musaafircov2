import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="bg-forest pt-36 pb-24 md:pt-44 md:pb-32">
      <Container narrow className="text-center">
        <p className="font-accent text-[clamp(5rem,3rem+12vw,11rem)] leading-none text-sunset">404</p>
        <h1 className="mt-4 font-display text-fluid-h2 font-bold text-sand">
          This trail goes nowhere
        </h1>
        <p className="mx-auto mt-4 max-w-md text-fluid-lead text-sand/70">
          The page you are looking for has moved or never existed. Let us get you back on the route.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">Back home</Button>
          <Button href="/trips" size="lg" variant="outlineLight">Browse trips</Button>
        </div>
      </Container>
    </div>
  )
}
