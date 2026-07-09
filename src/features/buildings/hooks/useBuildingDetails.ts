import { useQuery } from "@tanstack/react-query";
import { getBuildingDetails } from "@/features/buildings/api/BuildingApi";
import type { BuildingDetailsDb } from "../types/building.api.types";
import type { FloorUi } from "../modules/floor/types/floor.types";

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
      const mappedRooms = (floor.rooms || []).map((room) => {
        const mappedBeds = (room.beds || []).map((bed) => ({
          id: bed.id,
          roomId: bed.room_id,
          bedCode: bed.bed_code,
          status: bed.bed_status,
        }));

        return {
          id: room.id,
          floorId: room.floor_id,
          roomName: `Room ${room.room_number}`,
          roomNumber: room.room_number,
          roomType: room.room_type,
          monthlyRent: room.monthly_rent,
          status: room.status,
          capacity: mappedBeds.length,
          beds: mappedBeds,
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