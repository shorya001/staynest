import { useQuery } from "@tanstack/react-query";
import { getBuildingDetails } from "@/features/buildings/api/BuildingApi";
import type { BuildingDetailsDb } from "../types/building.api.types";
import type { BuildingDetailsUi } from "../types/building.ui.types";
import { mapFloorDbToUi } from "../mappers/floor.mapper";

const transformDbToUi = (dbData: BuildingDetailsDb): BuildingDetailsUi => ({
  id: dbData.id,
  name: dbData.name,
  code: dbData.code,
  address: dbData.address,
  city: dbData.city,
  state: dbData.state,
  pincode: dbData.pincode,
  status: dbData.status,
  floors: (dbData.floors || []).map(mapFloorDbToUi),
});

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