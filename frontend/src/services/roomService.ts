import { apiService } from "./apiService";

export type CreateRoomPayload = {
    name: string;
    description: string;
    roomType: "public" | "private";
};

export const roomService = {
    createRoom: (data: CreateRoomPayload) =>
        apiService<unknown>({
            method: "POST",
            url: "/room",
            data,
        }),

    getRooms: () =>
        apiService<unknown>({
            method: "GET",
            url: "/room",
        }),

    getRoom: (id: string) =>
        apiService<unknown>({
            method: "GET",
            url: `/room/${id}`,
        }),

    updateRoom: (id: string, data: Partial<CreateRoomPayload> & { isActive?: boolean }) =>
        apiService<unknown>({
            method: "PATCH",
            url: `/room/${id}`,
            data,
        }),

    deleteRoom: (id: string) =>
        apiService<unknown>({
            method: "DELETE",
            url: `/room/${id}`,
        }),
};
