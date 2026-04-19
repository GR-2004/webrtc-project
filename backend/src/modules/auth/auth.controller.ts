import { Request, Response } from "express";
import httpStatus from "http-status";
import authService, { getRefreshCookieMaxAgeMs } from "./auth.service";
import env from "../../config/env";
import { catchAsync } from "../../middleware/catchAsync";

const refreshCookieOptions = () =>
    ({
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        sameSite: "strict" as const,
        maxAge: getRefreshCookieMaxAgeMs(),
    });

const register = catchAsync(async (req: Request, res: Response) => {
    const result = await authService.register(req.body);
    res.status(httpStatus.CREATED).json(result);
});

const login = catchAsync(async (req: Request, res: Response) => {
    const { user, accessToken, refreshToken } = await authService.login(req.body);
    res.cookie("refreshToken", refreshToken, refreshCookieOptions());
    res.status(httpStatus.OK).json({
        user,
        accessToken,
    });
});

const logout = catchAsync(async (req: Request, res: Response) => {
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
});

const refreshToken = catchAsync(async (req: Request, res: Response) => {
    const cookieRefresh = req.cookies.refreshToken as string | undefined;
    if (!cookieRefresh) {
        res.status(httpStatus.UNAUTHORIZED).json({ message: "Missing refresh token" });
        return;
    }
    const { accessToken, refreshToken: newRefreshToken } =
        await authService.refreshToken(cookieRefresh);

    res.cookie("refreshToken", newRefreshToken, refreshCookieOptions());
    res.status(httpStatus.OK).json({ accessToken });
});

export default {
    register,
    login,
    logout,
    refreshToken,
};
