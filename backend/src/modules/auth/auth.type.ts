/** Safe fields returned from auth APIs (no secrets). */
export interface PublicUser {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    avatar_url: string | null;
    created_at: Date;
    updated_at: Date;
}

interface RegisterUserDto {
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    password: string;
}

interface LoginUserDto {
    username: string;
    password: string;
}

export type { RegisterUserDto, LoginUserDto };