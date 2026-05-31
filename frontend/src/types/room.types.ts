export type RoomType = "public" | "private";

export interface Room {
    id: string;
    name: string;
    description: string;
    room_type: RoomType;
    creator_id: string;
    creator_name: string;
    online_count: number;
    is_active: boolean;
    created_at: string;
}

export type CreateRoomPayload = {
    name: string;
    description: string;
    roomType: RoomType;
};

export type CreateRoomResponse = {
    room: Room;
};

export type UpdateRoomResponse = {
    room: Room;
};

export type ListRoomsParams = {
    search?: string;
    roomType?: RoomType;
    page?: number;
    limit?: number;
    isActive?: boolean;
};

export type ListRoomsResponse = {
    rooms: Room[];
    page: number;
    limit: number;
    total: number;
};

export type UseRoomOptions = {
    listParams?: ListRoomsParams;
    roomId?: string;
};

export type UpdateRoomPayload = Partial<CreateRoomPayload> & {
    isActive?: boolean;
};

export type UpdateRoomVariables = {
    id: string;
    data: UpdateRoomPayload;
};
