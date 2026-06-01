import { Router } from "express";
import userController from "./user.controller";
import { validate } from "../../middleware/validate.middleware";
import userValidation from "./user.validation";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router
    .get("/me", authMiddleware, userController.getMe)
    .put("/me", authMiddleware, validate(userValidation.updateMe), userController.updateMe)
    .delete("/me", authMiddleware, userController.deleteMe);

export default router;
