import supabase from "@/services/supabase";
import type {
  CreateFloorPayload,
  updateFloorPayload,
} from "../types/floor.ui.types";

export async function createFloor(payload: CreateFloorPayload) {
  const { data, error } = await supabase
    .from("floors")
    .insert([payload])
    .select();
  if (error) {
    console.log(error);
    throw new Error("Floor cannot be created.");
  }
  return data;
}

export async function updateFloor(floorId: string, obj: updateFloorPayload) {
  const { data, error } = await supabase
    .from("floors")
    .update(obj)
    .eq("id", floorId)
    .select();
  if (error) {
    console.log(error);
    throw new Error("Floor cannot be created.");
  }
  return data;
}
