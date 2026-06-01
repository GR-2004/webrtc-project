export interface User {
    id: string
    first_name: string
    last_name: string
    username: string
    email: string
    avatar_url: string | null
    created_at: string
    updated_at: string
}

export type GetMeResponse = {
    user: User
}

export type UpdateProfilePayload = {
    first_name?: string
    last_name?: string
    username?: string
    email?: string
    password?: string
}

export type UpdateProfileResponse = {
    user: User
}