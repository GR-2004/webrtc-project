import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UpdateProfilePayload } from "../types/user.types";
import { userService } from "../services/userService";
import { useAuthStore } from "../store/authStore";

export const userMeQueryKey = ["user", "me"] as const;

export const useUser = () => {
    const queryClient = useQueryClient();
    const setUser = useAuthStore((s) => s.setUser);
    const token = useAuthStore((s) => s.token);

    const getMe = useQuery({
        queryKey: userMeQueryKey,
        queryFn: userService.getMe,
        enabled: Boolean(token),
    });

    const updateMe = useMutation({
        mutationFn: (data: UpdateProfilePayload) => userService.updateMe(data),
        onSuccess: (data) => {
            setUser(data.user);
            queryClient.setQueryData(userMeQueryKey, { user: data.user });
        },
    });

    const deleteMe = useMutation({
        mutationFn: userService.deleteMe,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: userMeQueryKey });
        },
    });

    return {
        getMe,
        updateMe,
        deleteMe,

        getMeLoading: getMe.isPending,
        updateMeLoading: updateMe.isPending,
        deleteMeLoading: deleteMe.isPending,

        getMeError: getMe.error,
        updateMeError: updateMe.error,
        deleteMeError: deleteMe.error,
    };
};
