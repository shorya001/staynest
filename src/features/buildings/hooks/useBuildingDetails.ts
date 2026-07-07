import { getBuildingDetails } from "@/features/buildings/BuildingApi";
import { useQuery } from "@tanstack/react-query";
import { mapFloorDbToUi } from "../modules/floor/types/floor.mapper";

function useBuildingDetails(id: string) {
  const { data, isPending, error } = useQuery({
    queryKey: ["building", id],
    queryFn: () =>
      getBuildingDetails(id).then((dbData) => {
        return {
          ...dbData,
          floors: dbData.floors.map(mapFloorDbToUi),
        };
      }),
  });

  return { data, isPending, error };
}

export default useBuildingDetails;