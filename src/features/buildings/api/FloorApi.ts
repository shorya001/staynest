import supabase from "@/services/supabase";
import type { CreateFloorPayload } from "../types/floor.ui.types";

export async function createFloor( payload : CreateFloorPayload) {
  console.log(payload)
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
