import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateRoom as updateRoomApi } from "../api/RoomApi";
import { mapRoomFormToUpdatePayload } from "../mappers/room.mapper";
import type { RoomFormValues } from "../types/room.ui.types";

interface UpdateRoomInput extends RoomFormValues {
  roomId: string;
}

function useUpdateRoom() {
  const queryClient = useQueryClient();

  const { mutate: editRoom, isPending, error } = useMutation({
    mutationFn: (data: UpdateRoomInput) =>
      updateRoomApi(data.roomId, mapRoomFormToUpdatePayload(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["building"] });
    },
  });

  return { editRoom, isPending, error };
}

export default useUpdateRoom;