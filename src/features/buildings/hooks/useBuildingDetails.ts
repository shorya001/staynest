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
      const mappedRooms = (floor.rooms || []).map((room) => {
        const activeAssignments = (room.room_assignments || []).filter(
          (a) => a.status === "active"
        );

        return {
          id: room.id,
          floorId: room.floor_id,
          roomName: `Room ${room.room_number}`,
          roomNumber: room.room_number,
          roomType: room.room_type,
          monthlyRent: room.rent_per_seat,
          status: room.status,
          capacity: room.capacity || 0,
          occupiedCount: activeAssignments.length,
          occupants: activeAssignments.map((a) => ({
            assignmentId: a.id,
            tenantId: a.tenant?.id || "",
            name: a.tenant?.full_name || "Unknown",
            moveInDate: a.move_in_date,
          })),
        };
      });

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