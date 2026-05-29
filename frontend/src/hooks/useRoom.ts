import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
    ListRoomsParams,
    UseRoomOptions,
    UpdateRoomVariables,
} from "../types/room.types";
import { roomService } from "../services/roomService";

export const roomsListQueryKey = (params: ListRoomsParams) => ["rooms", params] as const;

export const useRoom = (options?: UseRoomOptions) => {
    const queryClient = useQueryClient();
    const listParams = options?.listParams ?? {};

    const getRooms = useQuery({
        queryKey: roomsListQueryKey(listParams),
        queryFn: () => roomService.getRooms(listParams),
    });

    const getRoom = useQuery({
        queryKey: ["room", options?.roomId],
        queryFn: () => roomService.getRoom(options!.roomId!),
        enabled: Boolean(options?.roomId),
    });

    const createRoom = useMutation({
        mutationFn: roomService.createRoom,
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["rooms"] });
        },
    });

    const updateRoom = useMutation({
        mutationFn: ({ id, data }: UpdateRoomVariables) =>
            roomService.updateRoom(id, data),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({ queryKey: ["rooms"] });
            void queryClient.invalidateQueries({ queryKey: ["room", variables.id] });
        },
    });

    const deleteRoom = useMutation({
        mutationFn: (id: string) => roomService.deleteRoom(id),
        onSuccess: (_data, id) => {
            void queryClient.invalidateQueries({ queryKey: ["rooms"] });
            void queryClient.removeQueries({ queryKey: ["room", id] });
        },
    });

    return {
        getRooms,
        getRoom,
        createRoom,
        updateRoom,
        deleteRoom,

        getRoomsLoading: getRooms.isPending,
        getRoomLoading: getRoom.isPending,
        getRoomsError: getRooms.error,
        getRoomError: getRoom.error,

        createRoomLoading: createRoom.isPending,
        updateRoomLoading: updateRoom.isPending,
        deleteRoomLoading: deleteRoom.isPending,

        createRoomError: createRoom.error,
        updateRoomError: updateRoom.error,
        deleteRoomError: deleteRoom.error,
    };
};
