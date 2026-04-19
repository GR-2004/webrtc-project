import { z } from 'zod'

const createRoom = z.object({
    body: z.object({
        name: z.string(),
        description: z.string(),
        roomType: z.enum(['public', 'private']),
    })
})

const getRooms = z.object({
    query: z.object({
        search: z.string().optional(),
        roomType: z.enum(['public', 'private']).optional(),
        isActive: z.string().transform((val) => val === 'true').optional(),
        createdBy: z.uuid().optional(),
        sortBy: z.enum(['created_at']).optional(),
        limit: z.string().transform((val) => parseInt(val)).optional(),
        page: z.string().transform((val) => parseInt(val)).optional()
    })
})

const getRoom = z.object({
    params: z.object({
        roomId: z.uuid()
    })
})

const updateRoom = z.object({
    params: z.object({
        roomId: z.uuid()
    }),
    body: z.object({
        name: z.string().optional(),
        description: z.string().optional(),
        roomType: z.enum(['public', 'private']).optional(),
        isActive: z.boolean().optional(),
    })
})

const deleteRoom = z.object({
    params: z.object({
        roomId: z.uuid()
    })
})

export default {
    createRoom,
    getRooms,
    getRoom,
    updateRoom,
    deleteRoom
}