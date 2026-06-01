import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
    UpdateParticipantRoleVariables,
    UseRoomParticipantOptions,
} from "../types/roomParticipant.types";
import { roomParticipantService } from "../services/roomParticipantService";

export const roomParticipantsQueryKey = (roomId: string) =>
    ["room-participants", roomId] as const;

export const useRoomParticipant = (options?: UseRoomParticipantOptions) => {
    const queryClient = useQueryClient();
    const roomId = options?.roomId;

    const getParticipants = useQuery({
        queryKey: roomParticipantsQueryKey(roomId ?? ""),
        queryFn: () => roomParticipantService.getParticipants(roomId!),
        enabled: Boolean(roomId),
    });

    const joinRoom = useMutation({
        mutationFn: (id: string) => roomParticipantService.joinRoom(id),
        onSuccess: (_data, id) => {
            void queryClient.invalidateQueries({
                queryKey: roomParticipantsQueryKey(id),
            });
        },
    });

    const leaveRoom = useMutation({
        mutationFn: (id: string) => roomParticipantService.leaveRoom(id),
        onSuccess: (_data, id) => {
            void queryClient.removeQueries({
                queryKey: roomParticipantsQueryKey(id),
            });
        },
    });

    const updateParticipantRole = useMutation({
        mutationFn: ({ roomId: rid, userId, role }: UpdateParticipantRoleVariables) =>
            roomParticipantService.updateParticipantRole(rid, userId, { role }),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({
                queryKey: roomParticipantsQueryKey(variables.roomId),
            });
        },
    });

    return {
        getParticipants,
        joinRoom,
        leaveRoom,
        updateParticipantRole,

        getParticipantsLoading: getParticipants.isPending,
        joinRoomLoading: joinRoom.isPending,
        leaveRoomLoading: leaveRoom.isPending,
        updateParticipantRoleLoading: updateParticipantRole.isPending,

        getParticipantsError: getParticipants.error,
        joinRoomError: joinRoom.error,
        leaveRoomError: leaveRoom.error,
        updateParticipantRoleError: updateParticipantRole.error,
    };
};
