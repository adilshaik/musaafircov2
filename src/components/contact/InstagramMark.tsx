interface InstagramMarkProps {
  className?: string
}

// lucide-react v1 no longer exports Instagram
export default function InstagramMark({ className }: InstagramMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="16.5" cy="7.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}
