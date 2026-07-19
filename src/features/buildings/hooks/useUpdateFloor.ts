import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateFloor as updateFloorApi } from "../api/FloorApi";
import { mapFloorFormToUpdatePayload } from "../mappers/floor.mapper";
import type { FloorFormValues } from "../types/floor.ui.types";

interface EditFloorInput extends FloorFormValues {
  floorId: string;
  buildingId: string;
}

function useUpdateFloor() {
  const queryClient = useQueryClient();

  const { mutate: editFloor, isPending, error } = useMutation({
    mutationFn: (data: EditFloorInput) =>
      updateFloorApi(data.floorId, mapFloorFormToUpdatePayload(data, data.buildingId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["building"] });
    },
  });

  return { editFloor, isPending, error };
}

export default useUpdateFloor;