import bcrypt from "bcrypt";
import { prisma } from "../../config/prisma";
import type { PublicUser } from "../auth/auth.type";
import { HttpError } from "../../utils/httpError";
import { publicUserSelect, toPublicUser } from "../../utils/toPublicUser";
import type { UpdateUserDto } from "./user.type";

const getMe = async (userId: string): Promise<PublicUser> => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: publicUserSelect,
    });

    if (!user) {
        throw new HttpError(404, "User not found");
    }

    return toPublicUser(user);
};

const assertUniqueUsernameOrEmail = async (
    userId: string,
    username?: string,
    email?: string,
) => {
    if (!username && !email) return;

    const conflict = await prisma.user.findFirst({
        where: {
            id: { not: userId },
            OR: [
                ...(username ? [{ username }] : []),
                ...(email ? [{ email }] : []),
            ],
        },
        select: { username: true, email: true },
    });

    if (!conflict) return;

    if (username && conflict.username === username) {
        throw new HttpError(409, "Username already taken");
    }
    if (email && conflict.email === email) {
        throw new HttpError(409, "Email already in use");
    }
};

const updateMe = async (
    userId: string,
    input: UpdateUserDto,
): Promise<PublicUser> => {
    const existing = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true },
    });

    if (!existing) {
        throw new HttpError(404, "User not found");
    }

    await assertUniqueUsernameOrEmail(userId, input.username, input.email);

    const data: {
        first_name?: string;
        last_name?: string;
        username?: string;
        email?: string;
        password_hash?: string;
    } = {};

    if (input.first_name !== undefined) data.first_name = input.first_name;
    if (input.last_name !== undefined) data.last_name = input.last_name;
    if (input.username !== undefined) data.username = input.username;
    if (input.email !== undefined) data.email = input.email;
    if (input.password !== undefined) {
        data.password_hash = await bcrypt.hash(input.password, 10);
    }

    const user = await prisma.user.update({
        where: { id: userId },
        data,
        select: publicUserSelect,
    });

    return toPublicUser(user);
};

const deleteMe = async (userId: string): Promise<void> => {
    const existing = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true },
    });

    if (!existing) {
        throw new HttpError(404, "User not found");
    }

    await prisma.$transaction([
        prisma.token.deleteMany({ where: { user_id: userId } }),
        prisma.roomParticipant.deleteMany({ where: { user_id: userId } }),
        prisma.roomParticipant.deleteMany({
            where: { room: { creator_id: userId } },
        }),
        prisma.room.deleteMany({ where: { creator_id: userId } }),
        prisma.user.delete({ where: { id: userId } }),
    ]);
};

export default {
    getMe,
    updateMe,
    deleteMe,
};
