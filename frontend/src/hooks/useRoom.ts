import { useMutation, useQuery } from "@tanstack/react-query";
import { roomService } from "../services";

export const useRoom = () => {
    const createRoom = useMutation({
        mutationFn: roomService.createRoom,
    });

    const getRooms = useQuery({
        queryKey: ["getRooms"],
        queryFn: roomService.getRooms
    })

    const getRoom = (id: string) => 
        useQuery({
            queryKey: ["getRoom", id],
            queryFn: () => roomService.getRoom(id)
        })
    
    const deleteRoom = (id: string) => 
        useQuery({
            queryKey: ["deleteRoom", id],
            queryFn: () => roomService.deleteRoom(id)
        })

    return { 
        createRoom,
        getRooms,
        getRoom,
        deleteRoom
    };
};