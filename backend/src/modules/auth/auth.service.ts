import env from "../../config/env";
import { prisma } from "../../config/prisma";
import type { LoginUserDto, PublicUser, RegisterUserDto } from "./auth.type";
import bcrypt from "bcrypt";
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import { tokenKind } from "../../utils/defines";
import { HttpError } from "../../utils/httpError";
import crypto from "crypto";

const toPublicUser = (user: {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    avatar_url: string | null;
    created_at: Date;
    updated_at: Date;
}): PublicUser => ({
    id: user.id,
    first_name: user.first_name,
    last_name: user.last_name,
    username: user.username,
    email: user.email,
    avatar_url: user.avatar_url,
    created_at: user.created_at,
    updated_at: user.updated_at,
});

const durationToMs = (duration: string): number => {
    const match = /^(\d+)(ms|s|m|h|d|w|y)$/i.exec(duration.trim());
    if (!match) {
        throw new Error(`Invalid token expiry duration: ${duration}`);
    }
    const amount = Number(match[1]);
    const unit = match[2].toLowerCase();
    const unitMs: Record<string, number> = {
        ms: 1,
        s: 1000,
        m: 60_000,
        h: 3_600_000,
        d: 86_400_000,
        w: 604_800_000,
        y: 365 * 86_400_000,
    };
    return amount * unitMs[unit];
};

/** Express cookie `maxAge` (ms) — same rules as `JWT_REFRESH_EXPIRATION` (e.g. `7d`). */
export const getRefreshCookieMaxAgeMs = (): number =>
    durationToMs(env.JWT_REFRESH_EXPIRATION);

const computeTokenHash = (token: string) => {
    return crypto.createHash('sha256').update(token).digest('hex');
};

const generateToken = (userId: string, secret: string, expires: string) => {
    const options: SignOptions = {
        expiresIn: expires as SignOptions["expiresIn"],
    };
    return jwt.sign({ sub: userId }, secret, options);
};

const expiresAtFromDuration = (duration: string): Date =>
    new Date(Date.now() + durationToMs(duration));

const saveToken = async (plainToken: string, userId: string, expires: string, tokenType: string) => {
    const tokenHash = computeTokenHash(plainToken);
    const expiresAt = expiresAtFromDuration(expires);
    await prisma.token.create({
        data: {
            token_hash: tokenHash,
            user_id: userId,
            type: tokenType,
            expires_at: expiresAt,
        },
    });
    return plainToken;
};

const generateAuthTokens = async (userId: string) => {
    const accessTokenExpiry = env.JWT_ACCESS_EXPIRATION
    const refreshTokenExpiry = env.JWT_REFRESH_EXPIRATION
    const accessTokenSecret = env.JWT_ACCESS_SECRET
    const refreshTokenSecret = env.JWT_REFRESH_SECRET
    const accessToken = generateToken(userId, accessTokenSecret, accessTokenExpiry)
    const refreshToken = generateToken(userId, refreshTokenSecret, refreshTokenExpiry)
    await saveToken(refreshToken, userId, refreshTokenExpiry, tokenKind.REFRESH);
    return { accessToken, refreshToken }
}

const validateRefreshToken = async (plainRefreshToken: string) => {
    let payload: JwtPayload;
    try {
        payload = jwt.verify(
            plainRefreshToken,
            env.JWT_REFRESH_SECRET,
        ) as JwtPayload;
    } catch {
        throw new HttpError(401, "Invalid refresh token");
    }

    const userId = payload.sub;
    if (!userId || typeof userId !== "string") {
        throw new HttpError(401, "Invalid refresh token");
    }

    const tokenHash = computeTokenHash(plainRefreshToken);
    const record = await prisma.token.findFirst({
        where: {
            token_hash: tokenHash,
            type: tokenKind.REFRESH,
            is_revoked: false,
            user_id: userId,
        },
    });

    if (!record) {
        throw new HttpError(401, "Invalid refresh token");
    }
    if (record.expires_at <= new Date()) {
        throw new HttpError(401, "Invalid refresh token");
    }

    return record;
};

const register = async (userData: RegisterUserDto) => {
    const { first_name, last_name, username, email, password } = userData;
    const isUsernameOrEmailExist = await prisma.user.findFirst({
        where: {
            OR: [
                { username },
                { email }
            ]
        }
    });
    if (isUsernameOrEmailExist) {
        throw new HttpError(409, "Username or email already exists");
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            first_name,
            last_name,
            username,
            email,
            password_hash: passwordHash
        }
    })
    return { user: toPublicUser(user) };
};

const login = async (userData: LoginUserDto) => {
    const { username, password } = userData;
    const user = await prisma.user.findUnique({
        where: { username },
        select: {
            id: true,
            first_name: true,
            last_name: true,
            username: true,
            email: true,
            avatar_url: true,
            created_at: true,
            updated_at: true,
            password_hash: true,
        },
    });
    if (!user) {
        throw new HttpError(401, "Incorrect username and password");
    }
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
        throw new HttpError(401, "Incorrect username and password");
    }
    const { accessToken, refreshToken } = await generateAuthTokens(user.id);

    return {
        user: toPublicUser(user),
        accessToken,
        refreshToken,
    };
};

const logout = async (refreshToken: string) => {
    const tokenHash = computeTokenHash(refreshToken);

    await prisma.token.deleteMany({
        where: { token_hash: tokenHash }
    });
};

const refreshToken = async (plainRefreshToken: string) => {
    const stored = await validateRefreshToken(plainRefreshToken);
    await prisma.token.delete({ where: { id: stored.id } });
    return generateAuthTokens(stored.user_id);
};

export default {
    register,
    login,
    logout,
    refreshToken
};