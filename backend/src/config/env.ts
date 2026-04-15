import { z } from 'zod';

/**
 * JWT expiry strings use the same format as `jsonwebtoken` / `ms`, e.g. `15m`, `7d`, `1h`.
 * You do not need a separate millisecond value: the app converts these to ms for the refresh
 * cookie `maxAge` and to a `Date` for the refresh row in the database.
 */
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production"]).default("development"),
    PORT: z.coerce.number().default(3000),
    DATABASE_URL: z.string(),
    JWT_ACCESS_SECRET: z.string(),
    /** Access JWT `expiresIn` (e.g. `15m`). */
    JWT_ACCESS_EXPIRATION: z.string(),
    JWT_REFRESH_SECRET: z.string(),
    /** Refresh JWT `expiresIn` and cookie lifetime (e.g. `7d`). */
    JWT_REFRESH_EXPIRATION: z.string(),
    FRONTEND_URL: z.string()
});

const env = envSchema.parse(process.env);

export default env;