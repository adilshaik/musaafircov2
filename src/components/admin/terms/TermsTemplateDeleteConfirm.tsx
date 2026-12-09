'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import { deleteTermsTemplateAction } from '@/lib/admin/terms-actions'
import type { TermsTemplate } from '@/types/terms'

interface TermsTemplateDeleteConfirmProps {
  template: TermsTemplate
  onDone: () => void
}

export default function TermsTemplateDeleteConfirm({ template, onDone }: TermsTemplateDeleteConfirmProps) {
  const router = useRouter()
  const [error, setError] = useState<string>()
  const [pending, startTransition] = useTransition()

  const confirm = () => {
    setError(undefined)
    startTransition(async () => {
      const result = await deleteTermsTemplateAction(template.id)
      if (result.ok) {
        onDone()
        router.refresh()
        return
      }
      setError(result.error ?? 'Something went wrong. Please try again.')
    })
  }

  return (
    <div className="space-y-4">
      {error && <Alert>{error}</Alert>}
      <p className="text-sm text-stone">
        <span className="font-semibold text-forest">{template.name}</span> will be removed from the template list.
        Trips that used it keep their own copy of the clauses. This cannot be undone.
      </p>
      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" size="sm" disabled={pending} onClick={onDone}>
          Cancel
        </Button>
        <Button type="button" size="sm" disabled={pending} aria-busy={pending} onClick={confirm}>
          {pending ? 'Deleting…' : 'Delete template'}
        </Button>
      </div>
    </div>
  )
}
