import { createBuilding as createBuildingApi } from "@/features/buildings/api/BuildingApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useCreateBuilding(){
    const queryClient = useQueryClient();
    const{mutate:createBuilding , isPending } = useMutation({
        mutationFn:(building_obj)=> createBuildingApi(building_obj),
        onSuccess:()=>{
          queryClient.invalidateQueries({ queryKey: ["buildings"] })
          toast.success("Building created sucessfully.");
        },
        onError:()=>{
            toast.error("Error in creating the building.");
        }
    }) 
    return {createBuilding,isPending};
}