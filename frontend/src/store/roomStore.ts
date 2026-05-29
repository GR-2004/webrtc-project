import { create } from "zustand";

/** Reserved for client-only room UI state (e.g. call view). Room data comes from the API via React Query. */
interface RoomState {
    // extend when needed (e.g. active call metadata)
}

export const useRoomStore = create<RoomState>(() => ({}));
