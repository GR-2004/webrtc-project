import { Router } from "express";
import authRouter from "../modules/auth/auth.route";
import roomRouter from "../modules/rooms/room.route";
import userRouter from "../modules/users/user.route";

const router = Router();

router.use("/auth", authRouter);
router.use("/rooms", roomRouter);
router.use("/users", userRouter);

export default router;