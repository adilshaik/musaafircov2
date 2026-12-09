import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react'

interface RowControlsProps {
  /** Singular noun for accessible names, e.g. "inclusion". */
  noun: string
  index: number
  count: number
  onMove: (offset: -1 | 1) => void
  onRemove: () => void
}

const BUTTON =
  'rounded-full p-2 text-stone transition-colors hover:bg-sand-dark hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset disabled:pointer-events-none disabled:opacity-30 cursor-pointer'

export default function RowControls({ noun, index, count, onMove, onRemove }: RowControlsProps) {
  const position = index + 1
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        className={BUTTON}
        disabled={index === 0}
        aria-label={`Move ${noun} ${position} up`}
        onClick={() => onMove(-1)}
      >
        <ArrowUp size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={BUTTON}
        disabled={index === count - 1}
        aria-label={`Move ${noun} ${position} down`}
        onClick={() => onMove(1)}
      >
        <ArrowDown size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${BUTTON} hover:text-red-600`}
        aria-label={`Remove ${noun} ${position}`}
        onClick={onRemove}
      >
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
