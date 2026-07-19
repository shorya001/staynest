import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRoom as createRoomApi } from "../api/RoomApi";
import { mapRoomFormToCreatePayload } from "../mappers/room.mapper";
import type { RoomFormValues } from "../types/room.ui.types";

interface CreateRoomInput extends RoomFormValues {
  floorId: string;
}

function useCreateRoom() {
  const queryClient = useQueryClient();

  const { mutate: createRoom, isPending, error } = useMutation({
    mutationFn: (data: CreateRoomInput) =>
      createRoomApi(mapRoomFormToCreatePayload(data, data.floorId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["building"] });
    },
  });

  return { createRoom, isPending, error };
}

export default useCreateRoom;