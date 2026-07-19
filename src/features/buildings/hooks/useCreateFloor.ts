import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFloor as createFloorApi } from "../api/FloorApi";
import { mapFloorFormToCreatePayload } from "../mappers/floor.mapper";
import type { FloorFormValues } from "../types/floor.ui.types";

interface CreateFloorInput extends FloorFormValues {
  buildingId: string;
}

function useCreateFloor() {
  const queryClient = useQueryClient();

  const { mutate: createFloor, isPending, error } = useMutation({
    mutationFn: (data: CreateFloorInput) =>
      createFloorApi(mapFloorFormToCreatePayload(data, data.buildingId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["building"] });
    },
  });

  return { createFloor, isPending, error };
}

export default useCreateFloor;