interface SectionAnchor {
  id: string
  label: string
}

interface SectionAnchorsProps {
  sections: SectionAnchor[]
}

// Horizontally scrollable jump links to each editor section
export default function SectionAnchors({ sections }: SectionAnchorsProps) {
  return (
    <nav aria-label="Editor sections" className="-mx-(--gutter) overflow-x-auto px-(--gutter) scrollbar-none xl:mx-0 xl:px-0">
      <ul className="flex w-max gap-2">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#section-${section.id}`}
              className="flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-forest shadow-soft transition-[background-color,transform] duration-150 hover:bg-sand-dark active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
