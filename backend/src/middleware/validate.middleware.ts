import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import httpStatus from "http-status";
import logger from "../config/logger";

type RequestSchema = z.ZodObject<{
  body?: z.ZodType;
  query?: z.ZodType;
  params?: z.ZodType;
}>;

export const validate = <T extends RequestSchema>(schema: T) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params || {},
    });

    if (!result.success) {
      logger.error(result.error.issues, "Validation failed");
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "Validation failed",
        errors: result.error.issues.map((e) => ({
          path: e.path.join("."),
          message: e.message,
        })),
      });
    }

    const parsed = result.data;

    if (parsed.body) req.body = parsed.body;
    if (parsed.params) {
      req.params = parsed.params as Record<string, string>;
    }

    req.validated = parsed;

    next();
  };
};