import { Request, Response } from "express";
import httpStatus from "http-status";
import type { UpdateParticipantRoleDto } from "./roomParticipants.type";
import roomParticipantsService from "./roomParticipants.service";
import { catchAsync } from "../../middleware/catchAsync";

const join = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;
    const roomId = req.params.id as string;
    const participant = await roomParticipantsService.joinRoom(roomId, userId);
    res.status(httpStatus.OK).json({ participant });
});

const leave = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;
    const roomId = req.params.id as string;
    await roomParticipantsService.leaveRoom(roomId, userId);
    res.status(httpStatus.OK).json({ message: "Left room successfully" });
});

const list = catchAsync(async (req: Request, res: Response) => {
    const roomId = req.params.id as string;
    const result = await roomParticipantsService.listParticipants(roomId);
    res.status(httpStatus.OK).json(result);
});

const updateRole = catchAsync(async (req: Request, res: Response) => {
    const actorUserId = req.user?.userId as string;
    const roomId = req.params.id as string;
    const targetUserId = req.params.userId as string;
    const body = req.body as UpdateParticipantRoleDto;
    const participant = await roomParticipantsService.updateParticipantRole(
        roomId,
        actorUserId,
        targetUserId,
        body,
    );
    res.status(httpStatus.OK).json({ participant });
});

export default {
    join,
    leave,
    list,
    updateRole,
};
