'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import SectionCard from '@/components/admin/SectionCard'
import StickyActionBar from '@/components/admin/StickyActionBar'
import StringListEditor from '@/components/admin/StringListEditor'
import useUnsavedWarning from '@/components/admin/useUnsavedWarning'
import FounderGalleryEditor from '@/components/admin/founder/FounderGalleryEditor'
import FounderPreview from '@/components/admin/founder/FounderPreview'
import ImagePreview from '@/components/admin/trip-editor/ImagePreview'
import { errorOf, type FieldErrors } from '@/components/admin/fieldErrors'
import {
  DRIVE_HINT,
  MAX_LIKES,
  draftFromProfile,
  limitErrors,
  type FounderDraft,
} from '@/components/admin/founder/founderDraft'
import { updateFounderAction } from '@/lib/admin/founder-actions'
import type { FounderProfile } from '@/types/founder'

interface FounderEditorProps {
  profile: FounderProfile
}

export default function FounderEditor({ profile }: FounderEditorProps) {
  const router = useRouter()
  const [saved, setSaved] = useState(() => draftFromProfile(profile))
  const [draft, setDraft] = useState(saved)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [justSaved, setJustSaved] = useState(false)
  const [pending, startTransition] = useTransition()

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved)
  useUnsavedWarning(dirty)

  const change = (patch: Partial<FounderDraft>) => {
    setDraft((current) => ({ ...current, ...patch }))
    setJustSaved(false)
  }

  const save = (event: React.FormEvent) => {
    event.preventDefault()
    setFormError(undefined)
    setJustSaved(false)
    const limits = limitErrors(draft)
    if (Object.keys(limits).length > 0) {
      setErrors(limits)
      setFormError('Fix the highlighted fields.')
      return
    }
    setErrors({})
    startTransition(async () => {
      const result = await updateFounderAction(draft)
      if (result.ok) {
        setSaved(draft)
        setJustSaved(true)
        router.refresh()
        return
      }
      setErrors(result.fieldErrors ?? {})
      setFormError(result.error ?? (result.fieldErrors ? 'Fix the highlighted fields.' : undefined))
    })
  }

  return (
    <form onSubmit={save} noValidate className="space-y-6">
      {formError && <Alert>{formError}</Alert>}
      {justSaved && <Alert variant="info">Saved. The About page now shows these changes.</Alert>}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <SectionCard className="space-y-6">
            <Input
              label="Name"
              id="name"
              value={draft.name}
              onChange={(event) => change({ name: event.target.value })}
              error={errorOf(errors, 'name')}
            />
            <Input
              label="Title"
              id="title"
              value={draft.title}
              onChange={(event) => change({ title: event.target.value })}
              error={errorOf(errors, 'title')}
            />
            <Textarea
              label="Bio"
              id="bio"
              rows={8}
              value={draft.bio}
              hint="Leave a blank line between paragraphs."
              onChange={(event) => change({ bio: event.target.value })}
              error={errorOf(errors, 'bio')}
            />
            <StringListEditor
              name="likes"
              label="What he loves"
              noun="item"
              items={draft.likes}
              hint={`Short phrases, up to ${MAX_LIKES}.`}
              onChange={(likes) => change({ likes })}
              errors={errors}
            />
          </SectionCard>
          <SectionCard className="space-y-3">
            <Input
              label="Portrait photo"
              id="photoUrl"
              value={draft.photoUrl}
              placeholder="https://…"
              hint={DRIVE_HINT}
              onChange={(event) => change({ photoUrl: event.target.value })}
              error={errorOf(errors, 'photoUrl')}
            />
            <ImagePreview src={draft.photoUrl} alt="Portrait preview" />
          </SectionCard>
          <SectionCard>
            <FounderGalleryEditor photos={draft.gallery} onChange={(gallery) => change({ gallery })} errors={errors} />
          </SectionCard>
        </div>
        <aside className="lg:sticky lg:top-4">
          <FounderPreview draft={draft} />
        </aside>
      </div>
      <StickyActionBar dirty={dirty} pending={pending} cancel={null}>
        <Button type="submit" size="sm" loading={pending} disabled={!dirty}>
          Save changes
        </Button>
      </StickyActionBar>
    </form>
  )
}
