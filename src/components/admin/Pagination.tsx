import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'

interface PaginationProps {
  page: number
  totalPages: number
  hrefFor: (page: number) => string
}

// Large previous / next controls with the current position between them
export default function Pagination({ page, totalPages, hrefFor }: PaginationProps) {
  return (
    <nav aria-label="Pagination" className="grid grid-cols-2 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
      {page > 1 ? (
        <Button href={hrefFor(page - 1)} variant="outline" leadingIcon={<ChevronLeft size={18} aria-hidden="true" />}>
          Previous
        </Button>
      ) : (
        <Button type="button" variant="outline" disabled leadingIcon={<ChevronLeft size={18} aria-hidden="true" />}>
          Previous
        </Button>
      )}
      <p className="order-first col-span-2 text-center text-sm font-semibold text-forest sm:order-none sm:col-span-1">
        Page {page} <span className="font-normal text-stone">of {totalPages}</span>
      </p>
      {page < totalPages ? (
        <Button href={hrefFor(page + 1)} variant="outline" trailingIcon={<ChevronRight size={18} aria-hidden="true" />}>
          Next
        </Button>
      ) : (
        <Button type="button" variant="outline" disabled trailingIcon={<ChevronRight size={18} aria-hidden="true" />}>
          Next
        </Button>
      )}
    </nav>
  )
}
