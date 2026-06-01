import { z } from "zod";

const updateMe = z.object({
    body: z
        .object({
            first_name: z.string().min(2).max(50).optional(),
            last_name: z.string().min(2).max(50).optional(),
            username: z.string().min(3).max(50).optional(),
            email: z.email().optional(),
            password: z.string().min(8).max(16).optional(),
        })
        .refine(
            (body) =>
                body.first_name !== undefined ||
                body.last_name !== undefined ||
                body.username !== undefined ||
                body.email !== undefined ||
                body.password !== undefined,
            { message: "At least one field is required to update" },
        ),
});

export default {
    updateMe,
};
