import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'

interface StoriesPaginationProps {
  page: number
  pageCount: number
}

function pageHref(page: number): string {
  return page <= 1 ? '/kahaniya' : `/kahaniya?page=${page}`
}

export default function StoriesPagination({ page, pageCount }: StoriesPaginationProps) {
  if (pageCount <= 1) return null

  return (
    <nav
      aria-label="Stories pages"
      className="mt-12 grid grid-cols-[1fr_auto_1fr] items-center gap-3 md:mt-16"
    >
      <div>
        {page > 1 && (
          <Button
            href={pageHref(page - 1)}
            variant="outline"
            size="md"
            leadingIcon={<ChevronLeft size={18} aria-hidden="true" />}
          >
            Prev
          </Button>
        )}
      </div>
      <p className="text-center text-sm font-semibold tabular-nums text-stone">
        Page {page} of {pageCount}
      </p>
      <div className="flex justify-end">
        {page < pageCount && (
          <Button
            href={pageHref(page + 1)}
            variant="primary"
            size="md"
            trailingIcon={<ChevronRight size={18} aria-hidden="true" />}
          >
            Next
          </Button>
        )}
      </div>
    </nav>
  )
}
