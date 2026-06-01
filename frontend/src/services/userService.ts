import type {
    GetMeResponse,
    UpdateProfilePayload,
    UpdateProfileResponse,
} from "../types/user.types";
import { apiService } from "./apiService";

export const userService = {
    getMe: () =>
        apiService<GetMeResponse>({
            method: "GET",
            url: "/users/me",
        }),

    updateMe: (data: UpdateProfilePayload) =>
        apiService<UpdateProfileResponse>({
            method: "PUT",
            url: "/users/me",
            data,
        }),

    deleteMe: () =>
        apiService<{ message: string }>({
            method: "DELETE",
            url: "/users/me",
        }),
};
