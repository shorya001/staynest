import type { FloorDb } from "../../floor/types/floor.api.types";
import type { FloorUi } from "../../floor/types/floor.types";

export function mapFloorDbToUi(floor: FloorDb): FloorUi {
    return {
      id: floor.id,
      floor_name: floor.floor_name,
      floor_number: floor.floor_number,
      building_id: floor.building_id,
      roomCount: floor.rooms?.length || 0,
    };
  }