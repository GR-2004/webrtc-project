import { Router } from "express";
import authRouter from "../modules/auth/auth.route";
import roomRouter from "../modules/rooms/room.route";

const router = Router();

router.use("/auth", authRouter);
router.use("/room", roomRouter);

export default router;