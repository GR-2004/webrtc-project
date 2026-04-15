import { NextFunction, Request, Response } from "express";
import logger from "../config/logger";
import { HttpError } from "../utils/httpError";

export const errorHandler = (
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    if (err instanceof HttpError) {
        res.status(err.statusCode).json({ message: err.message });
        return;
    }

    if (err instanceof Error) {
        logger.error(err, "Unhandled error");
    } else {
        logger.error({ err }, "Unhandled non-Error throw");
    }

    res.status(500).json({
        message: "Internal server error",
    });
};
