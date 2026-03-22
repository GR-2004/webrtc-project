import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import type { RoomType } from '../../store/roomStore'
import { useRoomStore } from '../../store/roomStore'

const Rooms = () => {
  const navigate = useNavigate()
  const rooms = useRoomStore((s) => s.rooms)
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | RoomType>('all')

  const filteredRooms = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rooms.filter((room) => {
      const matchesQuery =
        !q ||
        room.name.toLowerCase().includes(q) ||
        room.description.toLowerCase().includes(q)
      const matchesType = typeFilter === 'all' ? true : room.room_type === typeFilter
      return matchesQuery && matchesType
    })
  }, [query, typeFilter, rooms])

  return (
    <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
      <div className='container'>
        <div className='flex flex-col gap-8'>
          <div className='flex flex-col md:flex-row md:items-end md:justify-between gap-6'>
            <div className='space-y-2'>
              <h1 className='text-3xl md:text-4xl font-semibold tracking-tight text-text-primary'>
                Public Rooms
              </h1>
              <p className='text-text-secondary'>
                Discover active rooms, join as a listener, or become a speaker.
              </p>
            </div>

            <Button
              onClick={() => navigate('/create-room')}
              className='px-5 py-2.5 text-sm rounded-lg'
            >
              Create Room
            </Button>
          </div>

          {/* Search + filter */}
          <div className='rounded-2xl bg-bg-secondary/60 border border-hr/60 p-5 md:p-6'>
            <div className='flex flex-col md:flex-row gap-4 md:items-center'>
              <div className='flex-1'>
                <label className='block text-sm font-medium text-text-secondary mb-2'>
                  Search
                </label>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder='Search by room name or description...'
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                />
              </div>

              <div className='md:w-56'>
                <label className='block text-sm font-medium text-text-secondary mb-2'>
                  Room type
                </label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'all' | RoomType)}
                  className='w-full rounded-lg bg-input-bg border border-hr/80 px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent transition'
                >
                  <option value='all'>All</option>
                  <option value='public'>Public</option>
                  <option value='private'>Private</option>
                </select>
              </div>
            </div>
          </div>

          {/* Room list */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                className='rounded-2xl bg-bg-secondary border border-hr/60 p-6 md:p-7 flex flex-col gap-5 hover:border-hr transition-colors'
              >
                <div className='flex items-start justify-between gap-4'>
                  <div className='min-w-0'>
                    <h2 className='text-lg font-semibold text-text-primary truncate'>
                      {room.name}
                    </h2>
                    <p className='mt-2 text-sm text-text-secondary leading-relaxed'>
                      {room.description}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium border ${
                      room.room_type === 'public'
                        ? 'border-blue/40 text-blue'
                        : 'border-pink/40 text-pink'
                    }`}
                  >
                    {room.room_type}
                  </span>
                </div>

                <div className='flex items-center justify-between gap-4'>
                  <div className='flex items-center gap-4 text-sm text-text-secondary'>
                    <span>
                      <span className='text-text-primary font-medium'>
                        {room.online_count}
                      </span>{' '}
                      online
                    </span>
                    <span className='h-4 w-px bg-hr/60' />
                    <span>
                      Created by{' '}
                      <span className='text-text-primary font-medium'>
                        {room.creator_name}
                      </span>
                    </span>
                  </div>

                  <Button
                    variant='outline'
                    onClick={() => navigate(`/rooms/${room.id}`)}
                    className='px-4 py-2 text-sm rounded-lg'
                  >
                    Join
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <div className='rounded-2xl border border-hr/60 bg-bg-secondary/60 p-10 text-center'>
              <p className='text-text-secondary'>
                No rooms found. Try a different search.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Rooms
