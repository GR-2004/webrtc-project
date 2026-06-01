import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { useRoom, useRoomParticipant } from '../../hooks'
import { useAuthStore } from '../../store/authStore'
import { getApiErrorMessage } from '../../utils/getApiErrorMessage'

const Room = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const user = useAuthStore((s) => s.user)

  const { getRoom } = useRoom({ roomId: id })
  const {
    getParticipants,
    joinRoom,
    leaveRoom,
    updateParticipantRole,
    joinRoomLoading,
    leaveRoomLoading,
    updateParticipantRoleLoading,
    joinRoomError,
    getParticipantsError,
    updateParticipantRoleError,
  } = useRoomParticipant({ roomId: id })

  const { data, isLoading, isError, error, refetch } = getRoom
  const {
    data: participantsData,
    isLoading: participantsLoading,
    refetch: refetchParticipants,
  } = getParticipants

  const [isMuted, setIsMuted] = useState(false)
  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false)

  const room = data?.room
  const participants = participantsData?.participants ?? []
  const isCreator = user?.id === room?.creator_id

  useEffect(() => {
    if (!id) return
    joinRoom.mutate(id)
  }, [id, joinRoom.mutate])

  const speakers = useMemo(
    () => participants.filter((p) => p.role === 'speaker'),
    [participants],
  )
  const listeners = useMemo(
    () => participants.filter((p) => p.role === 'listener'),
    [participants],
  )

  const participantErrorMessage =
    (joinRoomError
      ? getApiErrorMessage(joinRoomError, 'Could not join this room.')
      : null) ||
    (getParticipantsError
      ? getApiErrorMessage(getParticipantsError, 'Could not load participants.')
      : null) ||
    (updateParticipantRoleError
      ? getApiErrorMessage(
          updateParticipantRoleError,
          'Could not update participant role.',
        )
      : null)

  const handleConfirmLeave = () => {
    if (!id) return
    leaveRoom.mutate(id, {
      onSuccess: () => {
        setLeaveDialogOpen(false)
        navigate('/rooms')
      },
    })
  }

  const handlePromote = (userId: string) => {
    if (!id) return
    updateParticipantRole.mutate({ roomId: id, userId, role: 'speaker' })
  }

  const toggleMute = () => {
    setIsMuted((prev) => !prev)
  }

  if (isLoading || (joinRoomLoading && participants.length === 0)) {
    return (
      <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
        <div className='container'>
          <p className='text-center text-text-secondary text-sm'>
            {joinRoomLoading ? 'Joining room…' : 'Loading room…'}
          </p>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
        <div className='container'>
          <div className='rounded-2xl border border-hr/60 bg-bg-secondary/60 p-10 text-center space-y-4'>
            <p className='text-text-secondary'>
              {getApiErrorMessage(error, 'Could not load this room.')}
            </p>
            <div className='flex flex-wrap justify-center gap-3'>
              <Button
                variant='outline'
                onClick={() => void refetch()}
                className='px-5 py-2.5 text-sm rounded-lg'
              >
                Retry
              </Button>
              <Button
                variant='outline'
                onClick={() => navigate('/rooms')}
                className='px-5 py-2.5 text-sm rounded-lg'
              >
                Back to Rooms
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!room) {
    return (
      <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
        <div className='container'>
          <div className='rounded-2xl border border-hr/60 bg-bg-secondary/60 p-10 text-center'>
            <p className='text-text-secondary'>Room not found.</p>
            <div className='mt-6 flex justify-center'>
              <Button
                variant='outline'
                onClick={() => navigate('/rooms')}
                className='px-5 py-2.5 text-sm rounded-lg'
              >
                Back to Rooms
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='w-full px-4 sm:px-6 lg:px-8 py-10 md:py-14'>
      <div className='container'>
        <div className='flex flex-col gap-8'>
          <div className='rounded-2xl bg-bg-secondary/70 border border-hr/60 p-6 md:p-8'>
            <div className='flex flex-col md:flex-row md:items-start md:justify-between gap-6'>
              <div className='min-w-0'>
                <div className='flex items-center gap-3 flex-wrap'>
                  <h1 className='text-2xl md:text-3xl font-semibold tracking-tight text-text-primary'>
                    {room.name}
                  </h1>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium border ${
                      room.room_type === 'public'
                        ? 'border-blue/40 text-blue'
                        : 'border-pink/40 text-pink'
                    }`}
                  >
                    {room.room_type}
                  </span>
                </div>
                <p className='mt-3 text-text-secondary leading-relaxed'>
                  {room.description || 'No description'}
                </p>
                <p className='mt-4 text-sm text-text-secondary'>
                  Created by{' '}
                  <span className='text-text-primary font-medium'>
                    {room.creator_name}
                  </span>
                </p>
              </div>

              <div className='flex flex-wrap items-center gap-3'>
                <Button
                  variant='outline'
                  onClick={() => setLeaveDialogOpen(true)}
                  disabled={leaveRoomLoading}
                  className='px-4 py-2 text-sm rounded-lg border-danger/40 text-danger hover:border-danger hover:text-danger'
                >
                  Leave
                </Button>
              </div>
            </div>
          </div>

          {participantErrorMessage && (
            <div className='rounded-2xl border border-danger/40 bg-bg-secondary/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
              <p className='text-sm text-danger' role='alert'>
                {participantErrorMessage}
              </p>
              <Button
                variant='outline'
                type='button'
                onClick={() => {
                  if (id) {
                    joinRoom.mutate(id)
                    void refetchParticipants()
                  }
                }}
                className='px-4 py-2 text-sm rounded-lg shrink-0'
              >
                Retry
              </Button>
            </div>
          )}

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <div className='rounded-2xl bg-bg-secondary border border-hr/60 p-6 md:p-7'>
              <div className='flex items-baseline justify-between'>
                <h2 className='text-lg font-semibold text-text-primary'>
                  Speakers
                </h2>
                <span className='text-sm text-text-secondary'>
                  {speakers.length}
                </span>
              </div>
              <div className='mt-5 space-y-3'>
                {participantsLoading && speakers.length === 0 && (
                  <p className='text-sm text-text-secondary'>Loading speakers…</p>
                )}
                {!participantsLoading && speakers.length === 0 && (
                  <p className='text-sm text-text-secondary'>No speakers yet.</p>
                )}
                {speakers.map((p) => (
                  <div
                    key={p.id}
                    className='flex items-center justify-between rounded-xl border border-hr/60 bg-bg-secondary/50 px-4 py-3'
                  >
                    <div className='flex items-center gap-3 min-w-0'>
                      <div className='h-9 w-9 rounded-full bg-input-bg border border-hr/60 flex items-center justify-center text-sm font-medium text-text-primary'>
                        {p.user.display_name.slice(0, 1).toUpperCase()}
                      </div>
                      <div className='min-w-0'>
                        <p className='text-sm font-medium text-text-primary truncate'>
                          {p.user.display_name}
                        </p>
                        <p className='text-xs text-text-secondary'>
                          {p.user_id === user?.id && isMuted ? 'Muted' : 'Speaker'}
                        </p>
                      </div>
                    </div>
                    <span className='text-xs font-medium text-success'>●</span>
                  </div>
                ))}
              </div>
            </div>

            <div className='rounded-2xl bg-bg-secondary border border-hr/60 p-6 md:p-7'>
              <div className='flex items-baseline justify-between'>
                <h2 className='text-lg font-semibold text-text-primary'>
                  Listeners
                </h2>
                <span className='text-sm text-text-secondary'>
                  {listeners.length}
                </span>
              </div>
              <div className='mt-5 space-y-3'>
                {participantsLoading && listeners.length === 0 && (
                  <p className='text-sm text-text-secondary'>Loading listeners…</p>
                )}
                {!participantsLoading && listeners.length === 0 && (
                  <p className='text-sm text-text-secondary'>No listeners yet.</p>
                )}
                {listeners.map((p) => (
                  <div
                    key={p.id}
                    className='flex items-center justify-between rounded-xl border border-hr/60 bg-bg-secondary/50 px-4 py-3'
                  >
                    <div className='flex items-center gap-3 min-w-0'>
                      <div className='h-9 w-9 rounded-full bg-input-bg border border-hr/60 flex items-center justify-center text-sm font-medium text-text-primary'>
                        {p.user.display_name.slice(0, 1).toUpperCase()}
                      </div>
                      <p className='text-sm font-medium text-text-primary truncate'>
                        {p.user.display_name}
                      </p>
                    </div>
                    {isCreator && (
                      <Button
                        variant='outline'
                        onClick={() => handlePromote(p.user_id)}
                        disabled={updateParticipantRoleLoading}
                        className='px-3 py-1.5 text-xs rounded-lg'
                      >
                        Promote
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className='rounded-2xl bg-bg-secondary/70 border border-hr/60 p-6 md:p-8'>
            <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-6'>
              <div>
                <h2 className='text-lg font-semibold text-text-primary'>
                  Audio controls
                </h2>
                <p className='mt-1 text-text-secondary text-sm'>
                  Mute is local UI for now. WebRTC/Socket.IO will power real audio later.
                </p>
              </div>

              <div className='flex flex-col sm:flex-row gap-3'>
                <Button
                  variant='outline'
                  onClick={toggleMute}
                  className='px-5 py-2.5 text-sm rounded-lg'
                >
                  {isMuted ? 'Unmute microphone' : 'Mute microphone'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={leaveDialogOpen}
        onClose={() => !leaveRoomLoading && setLeaveDialogOpen(false)}
        onConfirm={handleConfirmLeave}
        title='Leave room?'
        description={
          <>
            You are about to leave{' '}
            <span className='font-medium text-text-primary'>
              &ldquo;{room.name}&rdquo;
            </span>
            . You can rejoin from the rooms list anytime.
          </>
        }
        cancelLabel='Stay'
        confirmLabel='Leave room'
        confirmVariant='danger'
        isLoading={leaveRoomLoading}
        loadingLabel='Leaving…'
      />
    </div>
  )
}

export default Room
