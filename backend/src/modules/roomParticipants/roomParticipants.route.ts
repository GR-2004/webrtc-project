import { Router } from "express";
import roomParticipantsController from "./roomParticipants.controller";
import { validate } from "../../middleware/validate.middleware";
import roomParticipantsValidation from "./roomParticipants.validation";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router({ mergeParams: true });

router
    .post(
        "/join",
        authMiddleware,
        validate(roomParticipantsValidation.joinRoom),
        roomParticipantsController.join,
    )
    .post(
        "/leave",
        authMiddleware,
        validate(roomParticipantsValidation.leaveRoom),
        roomParticipantsController.leave,
    )
    .get(
        "/participants",
        authMiddleware,
        validate(roomParticipantsValidation.listParticipants),
        roomParticipantsController.list,
    )
    .patch(
        "/participants/:userId",
        authMiddleware,
        validate(roomParticipantsValidation.updateParticipantRole),
        roomParticipantsController.updateRole,
    );

export default router;
