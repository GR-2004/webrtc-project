import type {
    CreateRoomPayload,
    CreateRoomResponse,
    ListRoomsParams,
    ListRoomsResponse,
    Room,
    UpdateRoomPayload,
    UpdateRoomResponse,
} from "../types/room.types";
import { apiService } from "./apiService";

const buildRoomsQuery = (params: ListRoomsParams): string => {
    const sp = new URLSearchParams();
    if (params.search?.trim()) {
        sp.set("search", params.search.trim());
    }
    if (params.roomType) {
        sp.set("roomType", params.roomType);
    }
    if (params.page != null && params.page > 0) {
        sp.set("page", String(params.page));
    }
    if (params.limit != null && params.limit > 0) {
        sp.set("limit", String(params.limit));
    }
    if (params.isActive !== undefined) {
        sp.set("isActive", String(params.isActive));
    }
    const qs = sp.toString();
    return qs ? `?${qs}` : "";
};

export const roomService = {
    createRoom: (data: CreateRoomPayload) =>
        apiService<CreateRoomResponse>({
            method: "POST",
            url: "/rooms",
            data,
        }),

    getRooms: (params: ListRoomsParams = {}) =>
        apiService<ListRoomsResponse>({
            method: "GET",
            url: `/rooms${buildRoomsQuery(params)}`,
        }),

    getRoom: (id: string) =>
        apiService<{ room: Room }>({
            method: "GET",
            url: `/rooms/${id}`,
        }),

    updateRoom: (id: string, data: UpdateRoomPayload) =>
        apiService<UpdateRoomResponse>({
            method: "PATCH",
            url: `/rooms/${id}`,
            data,
        }),

    deleteRoom: (id: string) =>
        apiService<{ message: string }>({
            method: "DELETE",
            url: `/rooms/${id}`,
        }),
};
