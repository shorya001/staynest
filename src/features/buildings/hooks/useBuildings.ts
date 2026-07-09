import { getBuildings } from "@/features/buildings/api/BuildingApi"
import { useQuery } from "@tanstack/react-query"

function useBuildings(){
    
    const {isPending,data,error} = useQuery({
        queryKey:['buildings'],
        queryFn:getBuildings,
        
    })
    return {isPending,data,error};
}

export default useBuildings