import { useQuery } from "@tanstack/react-query";
import { getBuildingDetails } from "@/features/buildings/api/BuildingApi";
import type { BuildingDetailsDb } from "../types/building.api.types";
import type { FloorUi } from "../types/floor.ui.types";

export interface BuildingDetailsUi extends Omit<BuildingDetailsDb, "floors"> {
  floors: FloorUi[];
}

const transformDbToUi = (dbData: BuildingDetailsDb): BuildingDetailsUi => {
  return {
    id: dbData.id,
    name: dbData.name,
    code: dbData.code,
    address: dbData.address,
    city: dbData.city,
    state: dbData.state,
    pincode: dbData.pincode,
    status: dbData.status,
    created_at: dbData.created_at,
    updated_at: dbData.updated_at,
    floors: (dbData.floors || []).map((floor) => {
      // ⚡ Map rooms directly — no beds nesting anymore
      const mappedRooms = (floor.rooms || []).map((room) => {
        return {
          id: room.id,
          floorId: room.floor_id,
          roomName: `Room ${room.room_number}`,
          roomNumber: room.room_number,
          roomType: room.room_type,
          monthlyRent: room.monthly_rent,
          status: room.status,
          // ✅ Matches the actual DB column: rooms.capacity
          capacity: room.capacity || 0,
          // ✅ How many tenants are currently assigned (from room_assignments)
          occupiedCount: room.occupied_count || 0,
        };
      });

      return {
        id: floor.id,
        buildingId: floor.building_id,
        floorName: floor.floor_name,
        floorNumber: floor.floor_number,
        status: floor.status,
        roomCount: mappedRooms.length,
        rooms: mappedRooms,
      };
    }),
  };
};

function useBuildingDetails(id: string) {
  const { data, isPending, error } = useQuery<BuildingDetailsDb, Error, BuildingDetailsUi>({
    queryKey: ["building", id],
    queryFn: () => getBuildingDetails(id),
    enabled: !!id,
    select: transformDbToUi,
  });

  return { data, isPending, error };
}

export default useBuildingDetails;