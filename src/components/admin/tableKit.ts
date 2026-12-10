// Real table from md: up; below that each row becomes a stacked card with data-label captions
export const TABLE_CLASSES =
  'w-full text-left text-sm md:overflow-clip md:rounded-3xl md:bg-white md:shadow-soft max-md:block'
export const HEAD_CLASSES = 'max-md:sr-only'
export const HEAD_ROW_CLASSES = 'text-xs uppercase tracking-wider text-stone'
export const HEAD_CELL_CLASSES =
  'px-4 py-3 font-semibold md:sticky md:top-0 md:z-10 md:border-b md:border-stone/15 md:bg-white'
export const BODY_CLASSES = 'max-md:block max-md:space-y-3'
export const ROW_CLASSES =
  'animate-fade-in-up motion-reduce:animate-none border-b border-stone/10 transition-colors last:border-0 md:hover:bg-sand/60 max-md:block max-md:rounded-3xl max-md:border-0 max-md:bg-white max-md:p-5 max-md:shadow-soft [&:nth-child(2)]:[animation-delay:50ms] [&:nth-child(3)]:[animation-delay:100ms] [&:nth-child(4)]:[animation-delay:150ms] [&:nth-child(n+5)]:[animation-delay:200ms]'
export const ROW_HEADER_CLASSES = 'px-4 py-3 text-left max-md:block max-md:px-0 max-md:py-1.5'
export const CELL_CLASSES =
  'px-4 py-3 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-1.5 max-md:before:text-xs max-md:before:text-stone max-md:before:content-[attr(data-label)]'
export const ACTION_CELL_CLASSES =
  'px-4 py-3 max-md:mt-2 max-md:block max-md:border-t max-md:border-stone/10 max-md:px-0 max-md:pb-0 max-md:pt-3'

// CSS-only staggered entrance: content stays visible without JS, and reduced motion skips it
export const STAGGER_ITEM =
  'animate-fade-in-up motion-reduce:animate-none [&:nth-child(2)]:[animation-delay:50ms] [&:nth-child(3)]:[animation-delay:100ms] [&:nth-child(4)]:[animation-delay:150ms] [&:nth-child(n+5)]:[animation-delay:200ms]'
