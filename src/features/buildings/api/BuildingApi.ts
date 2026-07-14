import supabase from "../../../services/supabase";
import type { BuildingDetailsDb } from "../types/building.api.types";

export async function getBuildings() {
  const { data, error } = await supabase
    .from("buildings_summary")
    .select("*")
    .eq("status", "active");

  if (error) {
    console.error("Error fetching buildings summary:", error);
    return [];
  }
  console.log(data);
  return data;
}

export async function createBuilding(obj) {
  const { data, error } = await supabase
    .from("buildings")
    .insert([obj])
    .select();
  if (error) {
    console.log(error);
    throw new Error("Building cannot be created.");
  }
  return data;
}

export async function updateBuilding(id, obj) {
  const { data, error } = await supabase
    .from("buildings")
    .update(obj)
    .eq("id", id)
    .select();

  if (error) {
    console.log(error);
    throw new Error("Building cannot be updated");
  }

  return data && data.length > 0 ? data[0] : null;
}

export async function deleteBuilding(id: string) {
  const { data, error } = await supabase
    .from("buildings")
    .update({ status: "inactive" })
    .eq("id", id);

  if (error) {
    throw new Error("Building could not be deactivated");
  }
  return data;
}

export async function getBuildingDetails(buildingId: string): Promise<BuildingDetailsDb> {
  const { data, error } = await supabase
    .from("buildings")
    .select(`
      *,
      floors(
        *,
        rooms(
          *,
          room_assignments(
            id,
            status,
            move_in_date,
            move_out_date,
            tenant:tenants ( id, full_name, phone )
          )
        )
      )
    `)
    .eq("id", buildingId)
    .single();

  if (error) {
    console.error("Error fetching building details", error);
    throw error;
  }

  return data as unknown as BuildingDetailsDb;
}