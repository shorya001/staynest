import { updateBuilding } from "@/features/buildings/api/BuildingApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useEditBuilding() {
  const queryClient = useQueryClient();
  
  const { mutate: editBuilding, isPending } = useMutation({
    mutationFn: ({ id, building_obj }: { id: string | number; building_obj: any }) => 
      updateBuilding(id, building_obj),
    onSuccess: () => {
      toast.success("Building Updated Successfully.");
      queryClient.invalidateQueries({ queryKey: ["buildings"] });
    },
    onError: () => {
      toast.error("Error while updating building");
    }
  });

  return { editBuilding, isPending };
}

