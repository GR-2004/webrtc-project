import { prisma } from "../../config/prisma";
import { participantRole } from "../../utils/defines";
import { HttpError } from "../../utils/httpError";
import type {
    ListRoomParticipantsResult,
    ParticipantRole,
    RoomParticipantResponseDto,
    UpdateParticipantRoleDto,
} from "./roomParticipants.type";

const userSelect = {
    id: true,
    first_name: true,
    last_name: true,
    username: true,
    avatar_url: true,
} as const;

type ParticipantWithUser = {
    id: string;
    room_id: string;
    user_id: string;
    role: ParticipantRole;
    joined_at: Date;
    user: {
        id: string;
        first_name: string;
        last_name: string;
        username: string;
        avatar_url: string | null;
    };
};

const toParticipantResponse = (
    participant: ParticipantWithUser,
): RoomParticipantResponseDto => {
    const display_name =
        `${participant.user.first_name} ${participant.user.last_name}`.trim() ||
        participant.user.username;

    return {
        id: participant.id,
        room_id: participant.room_id,
        user_id: participant.user_id,
        role: participant.role,
        joined_at: participant.joined_at.toISOString(),
        user: {
            id: participant.user.id,
            username: participant.user.username,
            display_name,
            avatar_url: participant.user.avatar_url,
        },
    };
};

const assertActiveRoom = async (roomId: string) => {
    const room = await prisma.room.findUnique({
        where: { id: roomId },
        select: { id: true, is_active: true, creator_id: true },
    });

    if (!room) {
        throw new HttpError(404, "Room not found");
    }
    if (!room.is_active) {
        throw new HttpError(403, "This room is no longer active");
    }

    return room;
};

const joinRoom = async (
    roomId: string,
    userId: string,
): Promise<RoomParticipantResponseDto> => {
    const room = await assertActiveRoom(roomId);

    const existing = await prisma.roomParticipant.findUnique({
        where: {
            room_id_user_id: { room_id: roomId, user_id: userId },
        },
        include: { user: { select: userSelect } },
    });

    if (existing && existing.left_at === null) {
        return toParticipantResponse(existing);
    }

    const role =
        room.creator_id === userId
            ? participantRole.SPEAKER
            : participantRole.LISTENER;
    const now = new Date();

    const participant = existing
        ? await prisma.roomParticipant.update({
              where: { id: existing.id },
              data: {
                  role,
                  joined_at: now,
                  left_at: null,
              },
              include: { user: { select: userSelect } },
          })
        : await prisma.roomParticipant.create({
              data: {
                  room_id: roomId,
                  user_id: userId,
                  role,
              },
              include: { user: { select: userSelect } },
          });

    return toParticipantResponse(participant);
};

const leaveRoom = async (roomId: string, userId: string): Promise<void> => {
    const room = await assertActiveRoom(roomId);

    const participant = await prisma.roomParticipant.findUnique({
        where: {
            room_id_user_id: { room_id: roomId, user_id: userId },
        },
    });

    if (!participant || participant.left_at !== null) {
        throw new HttpError(404, "You are not an active participant in this room");
    }

    await prisma.roomParticipant.update({
        where: { id: participant.id },
        data: { left_at: new Date() },
    });
};

const listParticipants = async (
    roomId: string,
): Promise<ListRoomParticipantsResult> => {
    const room = await assertActiveRoom(roomId);

    const participants = await prisma.roomParticipant.findMany({
        where: { room_id: roomId, left_at: null },
        orderBy: [{ role: "desc" }, { joined_at: "asc" }],
        include: { user: { select: userSelect } },
    });

    return {
        participants: participants.map((p) => toParticipantResponse(p)),
    };
};

const updateParticipantRole = async (
    roomId: string,
    actorUserId: string,
    targetUserId: string,
    input: UpdateParticipantRoleDto,
): Promise<RoomParticipantResponseDto> => {
    const room = await assertActiveRoom(roomId);

    if (room.creator_id !== actorUserId) {
        throw new HttpError(
            403,
            "Only the room creator can change participant roles",
        );
    }

    if (
        targetUserId === room.creator_id &&
        input.role === participantRole.LISTENER
    ) {
        throw new HttpError(400, "The room creator cannot be demoted to listener");
    }

    const participant = await prisma.roomParticipant.findUnique({
        where: {
            room_id_user_id: { room_id: roomId, user_id: targetUserId },
        },
        include: { user: { select: userSelect } },
    });

    if (!participant || participant.left_at !== null) {
        throw new HttpError(404, "Participant not found in this room");
    }

    const updated = await prisma.roomParticipant.update({
        where: { id: participant.id },
        data: { role: input.role },
        include: { user: { select: userSelect } },
    });

    return toParticipantResponse(updated);
};

export default {
    joinRoom,
    leaveRoom,
    listParticipants,
    updateParticipantRole,
};
