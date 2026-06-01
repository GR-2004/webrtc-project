import type {
    JoinRoomResponse,
    ListRoomParticipantsResponse,
    UpdateParticipantRolePayload,
    UpdateParticipantRoleResponse,
} from "../types/roomParticipant.types";
import { apiService } from "./apiService";

export const roomParticipantService = {
    joinRoom: (roomId: string) =>
        apiService<JoinRoomResponse>({
            method: "POST",
            url: `/rooms/${roomId}/join`,
        }),

    leaveRoom: (roomId: string) =>
        apiService<{ message: string }>({
            method: "POST",
            url: `/rooms/${roomId}/leave`,
        }),

    getParticipants: (roomId: string) =>
        apiService<ListRoomParticipantsResponse>({
            method: "GET",
            url: `/rooms/${roomId}/participants`,
        }),

    updateParticipantRole: (
        roomId: string,
        userId: string,
        data: UpdateParticipantRolePayload,
    ) =>
        apiService<UpdateParticipantRoleResponse>({
            method: "PATCH",
            url: `/rooms/${roomId}/participants/${userId}`,
            data,
        }),
};
