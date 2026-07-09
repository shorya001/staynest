import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBuilding as deleteBuildingApi } from "@/features/buildings/api/BuildingApi";
import toast from "react-hot-toast";

export default function useDeleteBuilding() {
  const queryClient = useQueryClient();

  const { mutate: deleteBuilding, isPending: isDeleting } = useMutation({
    mutationFn: deleteBuildingApi,
    onSuccess: () => {
      toast.success("Building deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ["buildings"] });
    },
    onError: () => {
      toast.error("Error in deleting the building.");
    },
  });

  return { deleteBuilding, isDeleting };
}