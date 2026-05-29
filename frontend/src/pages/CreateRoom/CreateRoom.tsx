import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import type { RoomType } from '../../types'
import { useRoom } from '../../hooks'
import { getApiErrorMessage } from '../../utils/getApiErrorMessage'

const CreateRoom = () => {
  const navigate = useNavigate()
  const { createRoom, createRoomLoading, createRoomError } = useRoom()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [roomType, setRoomType] = useState<RoomType>('public')
  const [fieldError, setFieldError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFieldError(null)

    const trimmedName = name.trim()
    const trimmedDescription = description.trim()

    if (trimmedName.length < 2) {
      setFieldError('Room name must be at least 2 characters.')
      return
    }

    createRoom.mutate(
      {
        name: trimmedName,
        description: trimmedDescription,
        roomType,
      },
      {
        onSuccess: (data) => {
          navigate(`/rooms/${data.room.id}`)
        },
      },
    )
  }

  const apiErrorMessage = createRoomError
    ? getApiErrorMessage(createRoomError, 'Could not create room.')
    : null

  return (
    <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
      <div className='container'>
        <div className='mx-auto w-full max-w-2xl'>
          <div className='mb-8 space-y-2'>
            <h1 className='text-3xl md:text-4xl font-semibold tracking-tight text-text-primary'>
              Create a room
            </h1>
            <p className='text-text-secondary'>
              Give your room a name, add a short description, and choose whether it’s public or private.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className='rounded-2xl bg-bg-secondary/70 border border-hr/60 p-6 md:p-8 space-y-6'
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
                className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                required
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-sm font-medium text-text-secondary'>
                Description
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
                Public rooms are visible to all users. Private rooms require an invitation link.
              </p>
            </div>

            <div className='flex flex-col sm:flex-row gap-3 sm:justify-end pt-2'>
              <Button
                variant='outline'
                type='button'
                onClick={() => navigate('/rooms')}
                className='px-5 py-2.5 text-sm rounded-lg'
                disabled={createRoomLoading}
              >
                Cancel
              </Button>
              <Button
                className='px-5 py-2.5 text-sm rounded-lg'
                type='submit'
                disabled={createRoomLoading}
              >
                {createRoomLoading ? 'Creating…' : 'Create room'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateRoom
