import { Request, Response } from "express";
import httpStatus from "http-status";
import type { ListRoomsQuery, UpdateRoomDto } from "./room.type";
import roomService from "./room.service";
import { catchAsync } from "../../middleware/catchAsync";

const getAll = catchAsync(async (req: Request, res: Response) => {
    const validated = (req as Request & { validated?: { query: ListRoomsQuery } })
        .validated;
    const result = await roomService.getAllRooms(validated?.query ?? {});
    res.status(httpStatus.OK).json(result);
});

const create = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;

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

const getOne = catchAsync(async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const room = await roomService.getRoomById(id);
    res.status(httpStatus.OK).json({ room });
});

const updateOne = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;
    const id = req.params.id as string;
    const body = req.body as UpdateRoomDto;
    const room = await roomService.updateRoom(id, userId, body);
    res.status(httpStatus.OK).json({ room });
});

const deleteOne = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;
    const id = req.params.id as string;
    await roomService.deleteRoom(id, userId);
    res.status(httpStatus.OK).json({ message: "Room deleted successfully" });
});

export default {
    getAll,
    create,
    getOne,
    updateOne,
    deleteOne,
};
