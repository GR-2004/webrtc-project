import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import env from '../config/env'

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) {
            return res.status(401).json({ message: "No Token Found" })
        }
        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Invalid token format" })
        }
        const token = authHeader.split(" ")[1]
        const decode = jwt.verify(token, env.JWT_ACCESS_SECRET) as any;
        (req as any).user = {
            userId: decode.sub
        }

        next()
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token" })
    }
}