import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import RoomForm from '../../components/ui/RoomForm'
import { useRoom } from '../../hooks'
import { useAuthStore } from '../../store/authStore'
import type { Room, RoomType } from '../../types'
import { getApiErrorMessage } from '../../utils/getApiErrorMessage'

const Rooms = () => {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const [query, setQuery] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | RoomType>('all')
  const [formOpen, setFormOpen] = useState(false)
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create')
  const [editingRoom, setEditingRoom] = useState<Room | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [roomToDelete, setRoomToDelete] = useState<Room | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(query.trim()), 350)
    return () => clearTimeout(t)
  }, [query])

  const listParams = {
    search: debouncedSearch || undefined,
    roomType: typeFilter === 'all' ? undefined : typeFilter,
  }

  const { getRooms, deleteRoom, deleteRoomLoading, deleteRoomError } = useRoom({
    listParams,
  })

  const { data, isLoading, isError, error, refetch } = getRooms

  const rooms = data?.rooms ?? []
  const listError = isError ? getApiErrorMessage(error, 'Could not load rooms.') : null
  const deleteErrorMessage = deleteRoomError
    ? getApiErrorMessage(deleteRoomError, 'Could not delete room.')
    : null

  const openCreateForm = () => {
    setFormMode('create')
    setEditingRoom(null)
    setFormOpen(true)
  }

  const openEditForm = (room: Room) => {
    setFormMode('edit')
    setEditingRoom(room)
    setFormOpen(true)
  }

  const closeForm = () => {
    setFormOpen(false)
    setEditingRoom(null)
  }

  const openDeleteDialog = (room: Room) => {
    setRoomToDelete(room)
    setDeleteDialogOpen(true)
  }

  const closeDeleteDialog = () => {
    if (deleteRoomLoading) return
    setDeleteDialogOpen(false)
    setRoomToDelete(null)
  }

  const handleConfirmDelete = () => {
    if (!roomToDelete) return
    deleteRoom.mutate(roomToDelete.id, {
      onSuccess: () => {
        if (editingRoom?.id === roomToDelete.id) {
          closeForm()
        }
        setDeleteDialogOpen(false)
        setRoomToDelete(null)
      },
    })
  }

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
              onClick={openCreateForm}
              className='px-5 py-2.5 text-sm rounded-lg'
            >
              Create Room
            </Button>
          </div>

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

          {deleteErrorMessage && (
            <p className='text-sm text-danger' role='alert'>
              {deleteErrorMessage}
            </p>
          )}

          {listError && (
            <div className='rounded-2xl border border-danger/40 bg-bg-secondary/60 p-6 text-center space-y-3'>
              <p className='text-sm text-danger'>{listError}</p>
              <Button
                type='button'
                variant='outline'
                onClick={() => void refetch()}
                className='px-4 py-2 text-sm rounded-lg'
              >
                Retry
              </Button>
            </div>
          )}

          {isLoading && !listError && (
            <p className='text-center text-text-secondary text-sm py-8'>Loading rooms…</p>
          )}

          {!isLoading && !listError && (
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {rooms.map((room) => {
                const isOwner = user?.id === room.creator_id

                return (
                  <div
                    key={room.id}
                    className='rounded-2xl bg-bg-secondary border border-hr/60 p-6 md:p-7 flex flex-col gap-5 hover:border-hr transition-colors'
                  >
                    <div className='flex items-start justify-between gap-4'>
                      <div className='min-w-0'>
                        <h2 className='text-lg font-semibold text-text-primary truncate'>
                          {room.name}
                        </h2>
                        <p className='mt-2 text-sm text-text-secondary leading-relaxed line-clamp-3'>
                          {room.description || 'No description'}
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

                    <div className='flex flex-wrap items-center gap-2 pt-1'>
                      <Button
                        variant='outline'
                        onClick={() => navigate(`/rooms/${room.id}`)}
                        className='px-4 py-2 text-sm rounded-lg'
                      >
                        Join
                      </Button>
                      {isOwner && (
                        <>
                          <Button
                            variant='outline'
                            onClick={() => openEditForm(room)}
                            className='px-4 py-2 text-sm rounded-lg'
                          >
                            Edit
                          </Button>
                          <Button
                            variant='outline'
                            onClick={() => openDeleteDialog(room)}
                            disabled={deleteRoomLoading}
                            className='px-4 py-2 text-sm rounded-lg border-danger/40 text-danger hover:border-danger hover:text-danger'
                          >
                            Delete
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {!isLoading && !listError && rooms.length === 0 && (
            <div className='rounded-2xl border border-hr/60 bg-bg-secondary/60 p-10 text-center'>
              <p className='text-text-secondary'>
                No rooms found. Try a different search.
              </p>
            </div>
          )}

          {data && data.total > data.rooms.length && (
            <p className='text-center text-xs text-text-secondary'>
              Showing {data.rooms.length} of {data.total} rooms — adjust search or add
              pagination UI to load more.
            </p>
          )}
        </div>
      </div>

      <RoomForm
        mode={formMode}
        room={editingRoom ?? undefined}
        open={formOpen}
        variant='modal'
        onClose={closeForm}
        onSuccess={
          formMode === 'create'
            ? (room) => navigate(`/rooms/${room.id}`)
            : undefined
        }
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={handleConfirmDelete}
        title='Delete room?'
        description={
          roomToDelete ? (
            <>
              Are you sure you want to delete{' '}
              <span className='font-medium text-text-primary'>
                &ldquo;{roomToDelete.name}&rdquo;
              </span>
              ? This action cannot be undone.
            </>
          ) : null
        }
        cancelLabel='Cancel'
        confirmLabel='Delete'
        confirmVariant='danger'
        isLoading={deleteRoomLoading}
        loadingLabel='Deleting…'
      />
    </div>
  )
}

export default Rooms
