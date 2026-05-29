import { prisma } from "../../config/prisma";
import { HttpError } from "../../utils/httpError";
import {
    type CreateRoomDto,
    type ListRoomsQuery,
    type ListRoomsResult,
    type RoomResponseDto,
} from "./room.type";
import { DEFAULT_PAGE, DEFAULT_LIMIT, MAX_LIMIT } from "../../utils/defines";

const toRoomResponse = (room: {
    id: string;
    name: string;
    description: string | null;
    room_type: "public" | "private";
    is_active: boolean;
    created_at: Date;
    creator_id: string;
    creator: {
        first_name: string;
        last_name: string;
        username: string;
    };
}): RoomResponseDto => {
    const creator_name =
        `${room.creator.first_name} ${room.creator.last_name}`.trim() ||
        room.creator.username;

    return {
        id: room.id,
        name: room.name,
        description: room.description ?? "",
        room_type: room.room_type,
        creator_id: room.creator_id,
        creator_name,
        online_count: 0,
        is_active: room.is_active,
        created_at: room.created_at.toISOString(),
    };
};

const parseIntParam = (value: string | undefined, defaultVal: number, max: number) => {
    if (value === undefined || value === "") {
        return defaultVal;
    }
    const n = parseInt(value, 10);
    if (Number.isNaN(n) || n < 1) {
        return defaultVal;
    }
    return Math.min(n, max);
};

const getAllRooms = async (query: ListRoomsQuery): Promise<ListRoomsResult> => {
    const page = parseIntParam(query.page, DEFAULT_PAGE, 1_000_000);
    const limit = parseIntParam(query.limit, DEFAULT_LIMIT, MAX_LIMIT);
    const skip = (page - 1) * limit;

    const where: {
        OR?: Array<
            | { name: { contains: string; mode: "insensitive" } }
            | { description: { contains: string; mode: "insensitive" } }
        >;
        room_type?: "public" | "private";
        is_active?: boolean;
        creator_id?: string;
    } = {};
    const search = query.search?.trim();
    if (search) {
        where.OR = [
            { name: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
        ];
    }
    if (query.roomType) {
        where.room_type = query.roomType;
    }
    if (query.isActive !== undefined) {
        where.is_active = query.isActive;
    }
    if (query.createdBy) {
        where.creator_id = query.createdBy;
    }
    const orderBy = query.sortBy === "created_at" ? { created_at: "desc" as const } : { created_at: "desc" as const };
    const [total, rooms] = await Promise.all([
        prisma.room.count({ where }),
        prisma.room.findMany({
            where,
            orderBy,
            skip,
            take: limit,
            include: {
                creator: {
                    select: {
                        first_name: true,
                        last_name: true,
                        username: true,
                    },
                },
            },
        }),
    ]);
    return {
        rooms: rooms.map((r) => toRoomResponse(r)),
        page,
        limit,
        total,
    };
};

const getRoomById = async (roomId: string): Promise<RoomResponseDto> => {
    const room = await prisma.room.findFirst({
        where: { id: roomId },
        include: {
            creator: {
                select: {
                    first_name: true,
                    last_name: true,
                    username: true,
                },
            },
        },
    });
    if (!room) {
        throw new HttpError(404, "Room not found");
    }
    return toRoomResponse(room);
};

const createRoom = async (input: CreateRoomDto): Promise<RoomResponseDto> => {
    const room = await prisma.room.create({
        data: {
            name: input.name,
            description: input.description,
            room_type: input.roomType,
            creator_id: input.creatorId,
        },
        include: {
            creator: {
                select: {
                    first_name: true,
                    last_name: true,
                    username: true,
                },
            },
        },
    });

    return toRoomResponse(room);
};

const updateRoom = async (_roomID: string) => {};

const deleteRoom = async (_roomId: string) => {};

export default {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom,
};
