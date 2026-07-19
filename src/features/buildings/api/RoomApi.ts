import supabase from "@/services/supabase";
import type { CreateRoomPayload, UpdateRoomPayload } from "../types/room.ui.types";

export async function createRoom(payload: CreateRoomPayload) {
  const { data, error } = await supabase
    .from("rooms")
    .insert([payload])
    .select();

  if (error) {
    console.log(error);
    throw new Error("Room cannot be created.");
  }
  return data;
}

export async function updateRoom(roomId: string, payload: UpdateRoomPayload) {
  const { data, error } = await supabase
    .from("rooms")
    .update(payload)
    .eq("id", roomId)
    .select();

  if (error) {
    console.log(error);
    throw new Error("Room cannot be updated.");
  }
  return data;
}