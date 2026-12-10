'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import SectionCard from '@/components/admin/SectionCard'
import StickyActionBar from '@/components/admin/StickyActionBar'
import TermsClausesEditor from '@/components/admin/TermsClausesEditor'
import useUnsavedWarning from '@/components/admin/useUnsavedWarning'
import { errorOf, fieldErrorsFromZod, type FieldErrors } from '@/components/admin/fieldErrors'
import { createTermsTemplateAction, updateTermsTemplateAction } from '@/lib/admin/terms-actions'
import { termsTemplateInputSchema } from '@/lib/admin/schemas/terms'
import type { TermsTemplate } from '@/types/terms'

interface TermsTemplateEditorProps {
  /** Omit to create a new template. */
  template?: TermsTemplate
}

const LIST_PATH = '/admin/terms'

export default function TermsTemplateEditor({ template }: TermsTemplateEditorProps) {
  const router = useRouter()
  const [name, setName] = useState(template?.name ?? '')
  const [clauses, setClauses] = useState<string[]>(template?.clauses ?? [''])
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [done, setDone] = useState(false)
  const [pending, startTransition] = useTransition()

  const dirty =
    !done &&
    (name !== (template?.name ?? '') ||
      JSON.stringify(clauses) !== JSON.stringify(template?.clauses ?? ['']))
  useUnsavedWarning(dirty)

  const save = (event: React.FormEvent) => {
    event.preventDefault()
    setFormError(undefined)
    const parsed = termsTemplateInputSchema.safeParse({ name, clauses })
    if (!parsed.success) {
      setErrors(fieldErrorsFromZod(parsed.error))
      return
    }
    setErrors({})
    startTransition(async () => {
      const result = template
        ? await updateTermsTemplateAction(template.id, parsed.data)
        : await createTermsTemplateAction(parsed.data)
      if (result.ok) {
        setDone(true)
        router.push(LIST_PATH)
        return
      }
      setErrors(result.fieldErrors ?? {})
      setFormError(result.error ?? (result.fieldErrors ? 'Fix the highlighted fields.' : undefined))
    })
  }

  return (
    <form onSubmit={save} noValidate className="space-y-6">
      {formError && <Alert>{formError}</Alert>}
      <SectionCard className="space-y-6">
        <Input
          label="Template name"
          id="name"
          value={name}
          maxLength={80}
          onChange={(event) => setName(event.target.value)}
          error={errorOf(errors, 'name')}
        />
        <TermsClausesEditor name="clauses" clauses={clauses} onChange={setClauses} errors={errors} />
      </SectionCard>
      {template && (
        <p className="text-sm text-stone">
          Trips already using this template keep their own copy of the clauses, so saving here does not change them.
        </p>
      )}
      <StickyActionBar
        dirty={dirty}
        pending={pending}
        cancel={
          <Button
            href={LIST_PATH}
            variant="ghost"
            size="sm"
          >
            Cancel
          </Button>
        }
      >
        <Button type="submit" size="sm" loading={pending}>
          {template ? 'Save changes' : 'Create template'}
        </Button>
      </StickyActionBar>
    </form>
  )
}
