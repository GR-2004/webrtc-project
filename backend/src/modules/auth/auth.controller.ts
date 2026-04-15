import { Request, Response } from "express";
import httpStatus from "http-status";
import authService, { getRefreshCookieMaxAgeMs } from "./auth.service";
import logger from "../../config/logger";
import { HttpError } from "../../utils/httpError";
import env from "../../config/env";

const refreshCookieOptions = () =>
    ({
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        sameSite: "strict" as const,
        maxAge: getRefreshCookieMaxAgeMs(),
    });

const sendAuthError = (res: Response, error: unknown) => {
    if (error instanceof HttpError) {
        res.status(error.statusCode).json({ message: error.message });
        return;
    }
    logger.error(error, "Unexpected auth error");
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        message: "Internal server error",
    });
};

const register = async (req: Request, res: Response) => {
    try {
        const result = await authService.register(req.body);
        res.status(httpStatus.CREATED).json(result);
    } catch (error: unknown) {
        sendAuthError(res, error);
    }
};

const login = async (req: Request, res: Response) => {
    try {
        const { user, accessToken, refreshToken } = await authService.login(req.body);
        res.cookie("refreshToken", refreshToken, refreshCookieOptions());
        res.status(httpStatus.OK).json({
            user,
            accessToken,
        });
    } catch (error: unknown) {
        sendAuthError(res, error);
    }
};

const logout = async (req: Request, res: Response) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (refreshToken) {
            await authService.logout(refreshToken);
        }
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: "strict",
        });
        res.status(httpStatus.OK).json({ message: "Logged out successfully" });
    } catch (error: unknown) {
        sendAuthError(res, error);
    }
};

const refreshToken = async (req: Request, res: Response) => {
    try {
        const cookieRefresh = req.cookies.refreshToken as string | undefined;
        if (!cookieRefresh) {
            res.status(httpStatus.UNAUTHORIZED).json({ message: "Missing refresh token" });
            return;
        }
        const { accessToken, refreshToken: newRefreshToken } =
            await authService.refreshToken(cookieRefresh);

        res.cookie("refreshToken", newRefreshToken, refreshCookieOptions());
        res.status(httpStatus.OK).json({ accessToken });
    } catch (error: unknown) {
        sendAuthError(res, error);
    }
};

export default {
    register,
    login,
    logout,
    refreshToken,
};
