import { cn } from '@/lib/utils'

interface CollapsibleProps {
  open: boolean
  children: React.ReactNode
  className?: string
}

// Height-animating panel via grid rows; inert while closed so hidden content can't take focus
export default function Collapsible({ open, children, className }: CollapsibleProps) {
  return (
    <div
      inert={!open}
      className={cn(
        'grid transition-[grid-template-rows,opacity] duration-400 ease-out-expo motion-reduce:transition-none',
        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        className
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}
