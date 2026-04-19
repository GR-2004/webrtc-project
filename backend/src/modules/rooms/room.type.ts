interface CreateRoomDto {
    name: string;
    description: string;
    roomType: "public" | "private";
    creatorId: string;
}

interface RoomResponseDto {
    id: string;
    name: string;
    description: string;
    room_type: "public" | "private";
    creator_id: string;
    creator_name: string;
    online_count: number;
    is_active: boolean;
    created_at: string;
}

export type {
    CreateRoomDto,
    RoomResponseDto
}