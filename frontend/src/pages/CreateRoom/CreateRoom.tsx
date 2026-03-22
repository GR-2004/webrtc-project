import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import type { RoomType } from '../../store/roomStore'
import { useRoomStore } from '../../store/roomStore'
import { useAuthStore } from '../../store/authStore'

const CreateRoom = () => {
  const navigate = useNavigate()
  const createRoom = useRoomStore((s) => s.createRoom)
  const user = useAuthStore((s) => s.user)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [roomType, setRoomType] = useState<RoomType>('public')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newRoom = createRoom({
      name: name.trim(),
      description: description.trim(),
      room_type: roomType,
      creator_id: user?.id,
      creator_name: user ? `${user.first_name} ${user.last_name}` : undefined,
    })

    navigate(`/rooms/${newRoom.id}`)
  }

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
              >
                Cancel
              </Button>
              <Button className='px-5 py-2.5 text-sm rounded-lg' type='submit'>
                Create room
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateRoom

