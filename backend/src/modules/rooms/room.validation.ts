import { z } from 'zod'
import { roomTypeValues } from '../../utils/defines'

const createRoom = z.object({
    body: z.object({
        name: z.string().min(2).max(255),
        description: z.string().max(2000).optional().default(""),
        roomType: z.enum(roomTypeValues),
    }),
});

const getRooms = z.object({
    query: z.object({
        search: z.string().optional(),
        roomType: z.enum(roomTypeValues).optional(),
        isActive: z
            .string()
            .optional()
            .transform((val) => (val === undefined ? undefined : val === "true")),
        createdBy: z.uuid().optional(),
        sortBy: z.enum(["created_at"]).optional(),
        limit: z.string().optional(),
        page: z.string().optional(),
    }),
});

const getRoom = z.object({
    params: z.object({
        id: z.uuid(),
    }),
});

const updateRoom = z.object({
    params: z.object({
        id: z.uuid(),
    }),
    body: z
        .object({
            name: z.string().min(2).max(255).optional(),
            description: z.string().max(2000).optional(),
            roomType: z.enum(roomTypeValues).optional(),
            isActive: z.boolean().optional(),
        })
        .refine(
            (body) =>
                body.name !== undefined ||
                body.description !== undefined ||
                body.roomType !== undefined ||
                body.isActive !== undefined,
            { message: "At least one field is required to update" },
        ),
});

const deleteRoom = z.object({
    params: z.object({
        id: z.uuid(),
    }),
});

export default {
    createRoom,
    getRooms,
    getRoom,
    updateRoom,
    deleteRoom
}