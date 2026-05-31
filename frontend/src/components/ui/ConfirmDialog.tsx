import { useEffect } from 'react'
import type { ReactNode } from 'react'
import Button from './Button'

export type ConfirmDialogVariant = 'default' | 'danger'

export type ConfirmDialogProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: ReactNode
  cancelLabel?: string
  confirmLabel?: string
  confirmVariant?: ConfirmDialogVariant
  isLoading?: boolean
  loadingLabel?: string
  children?: ReactNode
  confirmDisabled?: boolean
  closeOnBackdrop?: boolean
}

const confirmVariantStyles: Record<ConfirmDialogVariant, string> = {
  default: '',
  danger:
    'bg-danger text-white hover:bg-danger/90 focus:ring-danger border border-danger/80',
}

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  cancelLabel = 'Cancel',
  confirmLabel = 'Confirm',
  confirmVariant = 'default',
  isLoading = false,
  loadingLabel,
  children,
  confirmDisabled = false,
  closeOnBackdrop = true,
}: ConfirmDialogProps) => {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open, isLoading, onClose])

  if (!open) {
    return null
  }

  const handleBackdropClick = () => {
    if (!closeOnBackdrop || isLoading) return
    onClose()
  }

  const confirmText = isLoading
    ? (loadingLabel ?? confirmLabel)
    : confirmLabel

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'
      role='dialog'
      aria-modal='true'
      aria-labelledby='confirm-dialog-title'
      aria-describedby={description ? 'confirm-dialog-description' : undefined}
      onClick={handleBackdropClick}
    >
      <div
        className='w-full max-w-md rounded-2xl bg-bg-secondary border border-hr/60 p-6 md:p-8 shadow-xl shadow-black/40'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='space-y-3'>
          <h2
            id='confirm-dialog-title'
            className='text-xl font-semibold text-text-primary'
          >
            {title}
          </h2>
          {description != null && (
            <div
              id='confirm-dialog-description'
              className='text-sm text-text-secondary leading-relaxed'
            >
              {description}
            </div>
          )}
        </div>

        {children && <div className='mt-5'>{children}</div>}

        <div className='mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3'>
          <Button
            variant='outline'
            type='button'
            onClick={onClose}
            disabled={isLoading}
            className='px-5 py-2.5 text-sm rounded-lg'
          >
            {cancelLabel}
          </Button>
          <Button
            type='button'
            onClick={onConfirm}
            disabled={isLoading || confirmDisabled}
            className={`px-5 py-2.5 text-sm rounded-lg ${confirmVariantStyles[confirmVariant]}`.trim()}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog
