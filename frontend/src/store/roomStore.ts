import { create } from 'zustand'

export type RoomType = 'public' | 'private'

export interface Room {
  id: string
  name: string
  description: string
  room_type: RoomType
  creator_id: string
  creator_name: string
  online_count: number
  is_active: boolean
  created_at: string
}

interface RoomState {
  rooms: Room[]
  createRoom: (data: {
    name: string
    description: string
    room_type: RoomType
    creator_id?: string
    creator_name?: string
  }) => Room
}

const now = new Date().toISOString()

const INITIAL_ROOMS: Room[] = [
  {
    id: 'room-1',
    name: 'Late-night deep talks',
    description:
      'Chill conversations, stories, and good vibes. Join as listener or speaker.',
    room_type: 'public',
    creator_id: 'user-aarav',
    creator_name: 'Aarav',
    online_count: 42,
    is_active: true,
    created_at: now,
  },
  {
    id: 'room-2',
    name: 'Frontend builders',
    description: 'React, TypeScript, state management, and shipping clean UI.',
    room_type: 'public',
    creator_id: 'user-meera',
    creator_name: 'Meera',
    online_count: 18,
    is_active: true,
    created_at: now,
  },
  {
    id: 'room-3',
    name: 'Private catch-up',
    description: 'Invite-only room for friends. Keep it cozy and secure.',
    room_type: 'private',
    creator_id: 'user-kabir',
    creator_name: 'Kabir',
    online_count: 6,
    is_active: true,
    created_at: now,
  },
  {
    id: 'room-4',
    name: 'Music & moods',
    description: 'Share what you’re listening to and discover new sounds.',
    room_type: 'public',
    creator_id: 'user-diya',
    creator_name: 'Diya',
    online_count: 27,
    is_active: true,
    created_at: now,
  },
]

export const useRoomStore = create<RoomState>((set) => ({
  rooms: INITIAL_ROOMS,

  createRoom: ({ name, description, room_type, creator_id, creator_name }) => {
    const id = `room-${Date.now()}`
    const newRoom: Room = {
      id,
      name,
      description,
      room_type,
      creator_id: creator_id ?? 'current-user',
      creator_name: creator_name ?? 'You',
      online_count: 1,
      is_active: true,
      created_at: new Date().toISOString(),
    }

    set((state) => ({
      rooms: [newRoom, ...state.rooms],
    }))

    return newRoom
  },
}))
