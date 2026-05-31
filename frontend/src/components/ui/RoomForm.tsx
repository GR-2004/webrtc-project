import { useEffect, useState } from 'react'
import Button from './Button'
import { useRoom } from '../../hooks'
import type { Room, RoomType } from '../../types'
import { getApiErrorMessage } from '../../utils/getApiErrorMessage'

export type RoomFormMode = 'create' | 'edit'

type RoomFormProps = {
  mode: RoomFormMode
  /** Required when `mode` is `edit`. */
  room?: Room
  open: boolean
  onClose: () => void
  onSuccess?: (room: Room) => void
  /** `modal` = overlay dialog; `page` = full-page layout (Create Room route). */
  variant?: 'modal' | 'page'
}

const RoomForm = ({
  mode,
  room,
  open,
  onClose,
  onSuccess,
  variant = 'modal',
}: RoomFormProps) => {
  const {
    createRoom,
    updateRoom,
    createRoomLoading,
    updateRoomLoading,
    createRoomError,
    updateRoomError,
  } = useRoom()

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [roomType, setRoomType] = useState<RoomType>('public')
  const [fieldError, setFieldError] = useState<string | null>(null)

  const isEdit = mode === 'edit'
  const isSubmitting = isEdit ? updateRoomLoading : createRoomLoading
  const apiError = isEdit ? updateRoomError : createRoomError

  useEffect(() => {
    if (!open) return
    if (isEdit && room) {
      setName(room.name)
      setDescription(room.description)
      setRoomType(room.room_type)
    } else if (!isEdit) {
      setName('')
      setDescription('')
      setRoomType('public')
    }
    setFieldError(null)
  }, [open, isEdit, room])

  if (!open && variant === 'modal') {
    return null
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFieldError(null)

    const trimmedName = name.trim()
    const trimmedDescription = description.trim()

    if (trimmedName.length < 2) {
      setFieldError('Room name must be at least 2 characters.')
      return
    }

    const payload = {
      name: trimmedName,
      description: trimmedDescription,
      roomType,
    }

    if (isEdit && room) {
      updateRoom.mutate(
        { id: room.id, data: payload },
        {
          onSuccess: (data) => {
            onSuccess?.(data.room)
            onClose()
          },
        },
      )
      return
    }

    createRoom.mutate(payload, {
      onSuccess: (data) => {
        onSuccess?.(data.room)
        onClose()
      },
    })
  }

  const apiErrorMessage = apiError
    ? getApiErrorMessage(
        apiError,
        isEdit ? 'Could not update room.' : 'Could not create room.',
      )
    : null

  const title = isEdit ? 'Edit room' : 'Create a room'
  const subtitle = isEdit
    ? 'Update your room details below.'
    : 'Give your room a name, add a short description, and choose whether it’s public or private.'
  const submitLabel = isEdit
    ? isSubmitting
      ? 'Saving…'
      : 'Save changes'
    : isSubmitting
      ? 'Creating…'
      : 'Create room'

  const form = (
    <>
      <div className={variant === 'page' ? 'mb-8 space-y-2' : 'mb-6 space-y-1'}>
        <h2
          className={
            variant === 'page'
              ? 'text-3xl md:text-4xl font-semibold tracking-tight text-text-primary'
              : 'text-xl font-semibold text-text-primary'
          }
        >
          {title}
        </h2>
        <p className='text-sm text-text-secondary'>{subtitle}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className={
          variant === 'page'
            ? 'rounded-2xl bg-bg-secondary/70 border border-hr/60 p-6 md:p-8 space-y-6'
            : 'space-y-6'
        }
      >
        {fieldError && (
          <p className='text-sm text-danger' role='alert'>
            {fieldError}
          </p>
        )}
        {apiErrorMessage && !fieldError && (
          <p className='text-sm text-danger' role='alert'>
            {apiErrorMessage}
          </p>
        )}

        <div className='space-y-2'>
          <label className='block text-sm font-medium text-text-secondary'>
            Room name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='e.g. Late-night deep talks'
            minLength={2}
            maxLength={255}
            className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
            required
          />
        </div>

        <div className='space-y-2'>
          <label className='block text-sm font-medium text-text-secondary'>
            Description{' '}
            {!isEdit && (
              <span className='text-text-secondary/70 font-normal'>(optional)</span>
            )}
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder='What is this room about?'
            rows={4}
            maxLength={2000}
            className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition resize-none'
          />
        </div>

        <div className='space-y-2'>
          <label className='block text-sm font-medium text-text-secondary'>
            Room type
          </label>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value as RoomType)}
            className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
          >
            <option value='public'>Public</option>
            <option value='private'>Private</option>
          </select>
          <p className='text-xs text-text-secondary'>
            Public rooms are visible to all users. Private rooms require an
            invitation link.
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-3 sm:justify-end pt-2'>
          <Button
            variant='outline'
            type='button'
            onClick={onClose}
            className='px-5 py-2.5 text-sm rounded-lg'
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            className='px-5 py-2.5 text-sm rounded-lg'
            type='submit'
            disabled={isSubmitting}
          >
            {submitLabel}
          </Button>
        </div>
      </form>
    </>
  )

  if (variant === 'page') {
    return <div className='w-full'>{form}</div>
  }

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'
      role='dialog'
      aria-modal='true'
      aria-labelledby='room-form-title'
      onClick={onClose}
    >
      <div
        className='w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-bg-secondary border border-hr/60 p-6 md:p-8 shadow-xl shadow-black/40'
        onClick={(e) => e.stopPropagation()}
      >
        {form}
      </div>
    </div>
  )
}

export default RoomForm
