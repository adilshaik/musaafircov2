interface StepHeadingProps {
  step: number
  children: React.ReactNode
}

// Numbered sub-heading for the stages of a short flow
export default function StepHeading({ step, children }: StepHeadingProps) {
  return (
    <h3 className="flex items-center gap-2.5 text-base font-semibold text-forest">
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-full bg-forest font-accent text-base text-sand"
      >
        {step}
      </span>
      {children}
    </h3>
  )
}
