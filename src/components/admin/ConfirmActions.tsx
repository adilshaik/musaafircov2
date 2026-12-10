import Button from '@/components/ui/Button'

interface ConfirmActionsProps {
  confirmLabel: string
  pending: boolean
  onConfirm: () => void
  onCancel: () => void
}

// Cancel / destructive-confirm button pair for confirm modals: stacked full-width on phones
export default function ConfirmActions({ confirmLabel, pending, onConfirm, onCancel }: ConfirmActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
      <Button type="button" variant="ghost" size="sm" className="max-sm:w-full" disabled={pending} onClick={onCancel}>
        Cancel
      </Button>
      <Button type="button" size="sm" className="max-sm:w-full" loading={pending} onClick={onConfirm}>
        {confirmLabel}
      </Button>
    </div>
  )
}
