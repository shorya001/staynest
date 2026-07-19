import type { FloorDb } from "../types/building.api.types";
import type {
  FloorUi,
  FloorFormValues,
  CreateFloorPayload,
  updateFloorPayload,
} from "../types/floor.ui.types";
import type { RoomUi } from "../types/room.ui.types";
import { mapRoomDbToUi } from "./room.mapper";

// ---------- DB -> UI ----------
export function mapFloorDbToUi(floor: FloorDb): FloorUi {
  const mappedRooms: RoomUi[] = (floor.rooms || []).map(mapRoomDbToUi);

  const totalCapacity = mappedRooms.reduce((sum, r) => sum + r.capacity, 0);
  const occupiedCount = mappedRooms.reduce((sum, r) => sum + r.occupiedCount, 0);

  return {
    id: floor.id,
    buildingId: floor.building_id,
    floorName: floor.floor_name,
    floorNumber: floor.floor_number,
    status: floor.status,
    roomCount: mappedRooms.length,
    totalCapacity,
    occupiedCount,
    occupancyPercent: totalCapacity > 0
      ? Math.round((occupiedCount / totalCapacity) * 100)
      : 0,
    rooms: mappedRooms,
  };
}

// ---------- UI form -> DB payload (CREATE) ----------
export function mapFloorFormToCreatePayload(
  form: FloorFormValues,
  buildingId: string
): CreateFloorPayload {
  return {
    floor_name: form.floorName,
    floor_number: form.floorNumber,
    building_id: buildingId,
  };
}

// ---------- UI form -> DB payload (UPDATE) ----------
export function mapFloorFormToUpdatePayload(
  form: FloorFormValues,
  buildingId: string
): updateFloorPayload {
  return {
    floor_name: form.floorName,
    floor_number: form.floorNumber,
    building_id: buildingId,
  };
}