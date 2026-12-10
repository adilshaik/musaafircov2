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
  'flex size-11 items-center justify-center rounded-full text-stone transition-[background-color,color,transform] duration-150 hover:bg-sand-dark hover:text-forest active:scale-90 active:bg-sand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset disabled:pointer-events-none disabled:opacity-30 cursor-pointer'

export default function RowControls({ noun, index, count, onMove, onRemove }: RowControlsProps) {
  const position = index + 1
  return (
    <div className="flex shrink-0 items-center justify-end">
      <button
        type="button"
        className={BUTTON}
        disabled={index === 0}
        aria-label={`Move ${noun} ${position} up`}
        onClick={() => onMove(-1)}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={BUTTON}
        disabled={index === count - 1}
        aria-label={`Move ${noun} ${position} down`}
        onClick={() => onMove(1)}
      >
        <ArrowDown size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${BUTTON} hover:text-red-700`}
        aria-label={`Remove ${noun} ${position}`}
        onClick={onRemove}
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </div>
  )
}
