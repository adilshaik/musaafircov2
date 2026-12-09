'use client'

import Link from 'next/link'
import { useState } from 'react'
import TermsTemplateDeleteConfirm from '@/components/admin/terms/TermsTemplateDeleteConfirm'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { formatDateTime } from '@/lib/format'
import type { TermsTemplate } from '@/types/terms'

interface TermsTemplatesTableProps {
  templates: TermsTemplate[]
}

interface Dialog {
  template: TermsTemplate
  open: boolean
}

const CELL =
  'px-4 py-3 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-1.5 max-md:before:text-xs max-md:before:text-stone max-md:before:content-[attr(data-label)]'

export default function TermsTemplatesTable({ templates }: TermsTemplatesTableProps) {
  const [dialog, setDialog] = useState<Dialog | null>(null)
  const close = () => setDialog((current) => (current ? { ...current, open: false } : null))

  return (
    <>
      <table className="w-full rounded-3xl bg-white text-left text-sm shadow-[0_8px_30px_rgba(26,36,33,0.08)] max-md:block max-md:bg-transparent max-md:shadow-none">
        <caption className="sr-only">Terms templates</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-stone/15 text-xs uppercase tracking-wider text-stone">
            {['Name', 'Clauses', 'Updated', 'Actions'].map((header) => (
              <th key={header} scope="col" className="px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block max-md:space-y-3">
          {templates.map((template) => (
            <tr
              key={template.id}
              className="border-b border-stone/10 last:border-0 max-md:block max-md:rounded-3xl max-md:border-0 max-md:bg-white max-md:p-5 max-md:shadow-[0_8px_30px_rgba(26,36,33,0.08)]"
            >
              <th scope="row" className="px-4 py-3 text-left font-semibold text-forest max-md:block max-md:px-0 max-md:py-1.5">
                <Link
                  href={`/admin/terms/${template.id}`}
                  className="break-words hover:text-sunset-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
                >
                  {template.name}
                </Link>
              </th>
              <td data-label="Clauses" className={CELL}>
                {template.clauses.length}
              </td>
              <td data-label="Updated" className={CELL}>
                {formatDateTime(template.updatedAt)}
              </td>
              <td className="px-4 py-3 max-md:flex max-md:justify-end max-md:px-0 max-md:pb-0 max-md:pt-3">
                <div className="flex gap-2">
                  <Button href={`/admin/terms/${template.id}`} size="sm" variant="outline" aria-label={`Edit ${template.name}`}>
                    Edit
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={`Delete ${template.name}`}
                    onClick={() => setDialog({ template, open: true })}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        open={dialog?.open ?? false}
        onClose={close}
        title={dialog ? `Delete ${dialog.template.name}?` : 'Delete template?'}
        size="sm"
      >
        {dialog && <TermsTemplateDeleteConfirm template={dialog.template} onDone={close} />}
      </Modal>
    </>
  )
}
