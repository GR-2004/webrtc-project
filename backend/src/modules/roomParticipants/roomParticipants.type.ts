import type { ParticipantRole } from "../../utils/defines";

interface ParticipantUserDto {
    id: string;
    username: string;
    display_name: string;
    avatar_url: string | null;
}

interface RoomParticipantResponseDto {
    id: string;
    room_id: string;
    user_id: string;
    role: ParticipantRole;
    joined_at: string;
    user: ParticipantUserDto;
}

interface ListRoomParticipantsResult {
    participants: RoomParticipantResponseDto[];
}

interface UpdateParticipantRoleDto {
    role: ParticipantRole;
}

export type {
    ParticipantRole,
    ParticipantUserDto,
    RoomParticipantResponseDto,
    ListRoomParticipantsResult,
    UpdateParticipantRoleDto,
};
