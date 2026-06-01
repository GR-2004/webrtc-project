import { z } from "zod";
import { participantRoleValues } from "../../utils/defines";

const idParam = z.object({
    params: z.object({
        id: z.uuid(),
    }),
});

const joinRoom = idParam;

const leaveRoom = idParam;

const listParticipants = idParam;

const updateParticipantRole = z.object({
    params: z.object({
        id: z.uuid(),
        userId: z.uuid(),
    }),
    body: z.object({
        role: z.enum(participantRoleValues),
    }),
});

export default {
    joinRoom,
    leaveRoom,
    listParticipants,
    updateParticipantRole,
};
