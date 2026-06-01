export type ParticipantRole = "speaker" | "listener";

export interface ParticipantUser {
    id: string;
    username: string;
    display_name: string;
    avatar_url: string | null;
}

export interface RoomParticipant {
    id: string;
    room_id: string;
    user_id: string;
    role: ParticipantRole;
    joined_at: string;
    user: ParticipantUser;
}

export type ListRoomParticipantsResponse = {
    participants: RoomParticipant[];
};

export type JoinRoomResponse = {
    participant: RoomParticipant;
};

export type UpdateParticipantRolePayload = {
    role: ParticipantRole;
};

export type UpdateParticipantRoleResponse = {
    participant: RoomParticipant;
};

export type UpdateParticipantRoleVariables = {
    roomId: string;
    userId: string;
    role: ParticipantRole;
};

export type UseRoomParticipantOptions = {
    roomId?: string;
};
