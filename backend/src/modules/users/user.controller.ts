import { Request, Response } from "express";
import httpStatus from "http-status";
import type { UpdateUserDto } from "./user.type";
import userService from "./user.service";
import { catchAsync } from "../../middleware/catchAsync";

const getMe = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;
    const user = await userService.getMe(userId);
    res.status(httpStatus.OK).json({ user });
});

const updateMe = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;
    const body = req.body as UpdateUserDto;
    const user = await userService.updateMe(userId, body);
    res.status(httpStatus.OK).json({ user });
});

const deleteMe = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.userId as string;
    await userService.deleteMe(userId);
    res.status(httpStatus.OK).json({ message: "Account deleted successfully" });
});

export default {
    getMe,
    updateMe,
    deleteMe,
};
