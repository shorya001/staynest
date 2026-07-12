import { getBuildings } from "@/features/buildings/api/BuildingApi";
import { useQuery } from "@tanstack/react-query";
import type { BuildingSummaryDb } from "../types/building.api.types";
import type { BuildingSummaryUi } from "../types/building.ui.types";

const transformSummaryDbToUi = (
  row: BuildingSummaryDb
): BuildingSummaryUi => ({
  id: row.id,
  name: row.name,
  code: row.code,
  address: row.address,
  city: row.city,
  state: row.state,
  pincode: row.pincode,
  status: row.status,
  floorCount: row.floor_count,
  roomCount: row.room_count,
  totalCapacity: row.total_capacity,
  occupiedCount: row.occupied_count,
  vacantCount: row.vacant_count,
});

function useBuildings() {
  const { isPending, data, error } = useQuery<
    BuildingSummaryDb[],
    Error,
    BuildingSummaryUi[]
  >({
    queryKey: ["buildings"],
    queryFn: getBuildings,
    select: (rows) => rows.map(transformSummaryDbToUi),
  });

  return { isPending, data, error };
}

export default useBuildings;