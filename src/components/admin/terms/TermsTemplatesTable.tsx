'use client'

import Link from 'next/link'
import { useState } from 'react'
import TermsTemplateDeleteConfirm from '@/components/admin/terms/TermsTemplateDeleteConfirm'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import {
  ACTION_CELL_CLASSES,
  BODY_CLASSES,
  CELL_CLASSES,
  HEAD_CELL_CLASSES,
  HEAD_CLASSES,
  HEAD_ROW_CLASSES,
  ROW_CLASSES,
  ROW_HEADER_CLASSES,
  TABLE_CLASSES,
} from '@/components/admin/tableKit'
import { formatDateTime } from '@/lib/format'
import type { TermsTemplate } from '@/types/terms'

interface TermsTemplatesTableProps {
  templates: TermsTemplate[]
}

interface Dialog {
  template: TermsTemplate
  open: boolean
}

export default function TermsTemplatesTable({ templates }: TermsTemplatesTableProps) {
  const [dialog, setDialog] = useState<Dialog | null>(null)
  const close = () => setDialog((current) => (current ? { ...current, open: false } : null))

  return (
    <>
      <table role="table" className={TABLE_CLASSES}>
        <caption className="sr-only">Terms templates</caption>
        <thead role="rowgroup" className={HEAD_CLASSES}>
          <tr role="row" className={HEAD_ROW_CLASSES}>
            {['Name', 'Clauses', 'Updated', 'Actions'].map((header) => (
              <th key={header} role="columnheader" scope="col" className={HEAD_CELL_CLASSES}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={BODY_CLASSES}>
          {templates.map((template) => (
            <tr key={template.id} role="row" className={ROW_CLASSES}>
              <th role="rowheader" scope="row" className={`${ROW_HEADER_CLASSES} font-semibold text-forest`}>
                <Link
                  href={`/admin/terms/${template.id}`}
                  className="break-words hover:text-sunset-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
                >
                  {template.name}
                </Link>
              </th>
              <td role="cell" data-label="Clauses" className={CELL_CLASSES}>
                {template.clauses.length}
              </td>
              <td role="cell" data-label="Updated" className={CELL_CLASSES}>
                {formatDateTime(template.updatedAt)}
              </td>
              <td role="cell" className={ACTION_CELL_CLASSES}>
                <div className="grid grid-cols-2 gap-2 md:flex md:justify-end">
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
