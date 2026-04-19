import { prisma } from "../../config/prisma";
import { CreateRoomDto, RoomResponseDto } from "./room.type";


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

const getAllRooms = async () => {};

const getRoom = async (_roomId: string) => {};

const updateRoom = async (_roomID: string) => {};

const deleteRoom = async (_roomId: string) => {};

export default {
    createRoom,
    getAllRooms,
    getRoom,
    updateRoom,
    deleteRoom,
};
