import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFloor as createFloorApi } from "../api/FloorApi";
import type { FloorFormValues, CreateFloorPayload } from "../types/floor.ui.types";

interface CreateFloorInput extends FloorFormValues {
  buildingId: string;
}

const transformUiToApi = (data: CreateFloorInput): CreateFloorPayload => ({
  floor_name: data.floorName,
  floor_number: data.floorNumber,
  building_id: data.buildingId,
});

function useCreateFloor() {
  const queryClient = useQueryClient();

  const {
    mutate: createFloor,
    isPending,
    error,
    isSuccess,
  } = useMutation({
    mutationFn: (data: CreateFloorInput) => { 
        console.log(data)
        return createFloorApi(transformUiToApi(data))},
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["building"] });
    },
  });

  return { createFloor, isPending, error, isSuccess };
}

export default useCreateFloor;