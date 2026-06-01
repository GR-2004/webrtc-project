import type { PublicUser } from "../modules/auth/auth.type";

export const toPublicUser = (user: {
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

export const publicUserSelect = {
    id: true,
    first_name: true,
    last_name: true,
    username: true,
    email: true,
    avatar_url: true,
    created_at: true,
    updated_at: true,
} as const;
