interface CreateRoomDto {
    name: string;
    description: string;
    roomType: "public" | "private";
    creatorId: string;
}

interface ListRoomsQuery {
    search?: string;
    roomType?: "public" | "private";
    isActive?: boolean;
    createdBy?: string;
    sortBy?: "created_at";
    limit?: string;
    page?: string;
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

interface ListRoomsResult {
    rooms: RoomResponseDto[];
    page: number;
    limit: number;
    total: number;
}

interface UpdateRoomDto {
    name?: string;
    description?: string;
    roomType?: "public" | "private";
    isActive?: boolean;
}

export type {
    CreateRoomDto,
    ListRoomsQuery,
    ListRoomsResult,
    RoomResponseDto,
    UpdateRoomDto,
};