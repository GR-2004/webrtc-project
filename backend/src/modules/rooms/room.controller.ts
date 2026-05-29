import { Request, Response } from "express";
import httpStatus from "http-status";
import type { ListRoomsQuery } from "./room.type";
import roomService from "./room.service";
import { catchAsync } from "../../middleware/catchAsync";

const getAllRooms = catchAsync(async (req: Request, res: Response) => {
    const validated = (req as Request & { validated?: { query: ListRoomsQuery } })
        .validated;
    const result = await roomService.getAllRooms(validated?.query ?? {});
    res.status(httpStatus.OK).json(result);
});

const createRoom = catchAsync(async (req: Request, res: Response) => {
    const userId = (req as Request & { user?: { userId: string } }).user?.userId;
    if (!userId) {
        res.status(httpStatus.UNAUTHORIZED).json({ message: "Unauthorized" });
        return;
    }

    const { name, description, roomType } = req.body as {
        name: string;
        description: string;
        roomType: "public" | "private";
    };

    const room = await roomService.createRoom({
        name,
        description,
        roomType,
        creatorId: userId,
    });

    res.status(httpStatus.CREATED).json({ room });
});

const getRoom = catchAsync(async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const room = await roomService.getRoomById(id);
    res.status(httpStatus.OK).json({ room });
});

const updateRoom = catchAsync(async (_req: Request, res: Response) => {
    res.status(httpStatus.NOT_IMPLEMENTED).json({ message: "Not implemented" });
});

const deleteRoom = catchAsync(async (_req: Request, res: Response) => {
    res.status(httpStatus.NOT_IMPLEMENTED).json({ message: "Not implemented" });
});

export default {
    getAllRooms,
    createRoom,
    getRoom,
    updateRoom,
    deleteRoom,
};
