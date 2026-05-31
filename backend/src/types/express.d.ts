import "express";

declare global {
    namespace Express {
        interface Request {
            /** Full output of the route validation schema (body / query / params). */
            validated?: unknown;
            user?: { userId: string };
        }
    }
}

export {};
