export const tokenKind = {
    ACCESS: "access",
    REFRESH: "refresh",
} as const;

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;

export const participantRole = {
    SPEAKER: "speaker",
    LISTENER: "listener",
} as const;

export type ParticipantRole =
    (typeof participantRole)[keyof typeof participantRole];

export const participantRoleValues = [
    participantRole.SPEAKER,
    participantRole.LISTENER,
] as const;

export const roomType = {
    PUBLIC: "public",
    PRIVATE: "private",
} as const;

export type RoomType = (typeof roomType)[keyof typeof roomType];

export const roomTypeValues = [roomType.PUBLIC, roomType.PRIVATE] as const;
