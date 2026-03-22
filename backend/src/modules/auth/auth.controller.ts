import { Request, Response } from "express";
import httpStatus from "http-status";
import authService from "./auth.service"
import logger from "../../config/logger";

const register = async (req: Request, res: Response) => {
    try {
        const user = await authService.register(req.body);
        res.status(httpStatus.CREATED).json(user);
    } catch (error: any) {
        logger.error(error, "Error registering user");
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            message: error.message || 'Internal server error'
        });
    }
}

const login = async (req: Request, res: Response) => {
    try {
        const user = await authService.login(req.body);
        res.status(httpStatus.OK).json(user);
    } catch (error: any) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            message: error.message || 'Internal server error'
        });
    }
}

export default {
    register,
    login
}