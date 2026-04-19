import { z } from 'zod';

const register = z.object({
    body: z.object({
        first_name: z.string().min(2),
        last_name: z.string().min(2),
        username: z.string().min(3),
        email: z.email(),
        password: z.string().min(8).max(16),
    }),
});

const login = z.object({
    body: z.object({
        username: z.string().min(3),
        password: z.string().min(8).max(16),
    }),
});

export default {
    register,
    login,
};