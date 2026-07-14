import type { FloorUi } from "../../types/floor.ui.types";
import type { 
  SidePanelEntity, 
  SidePanelMode, 
  SidePanelFloor, 
  SidePanelRoom 
} from "../../floorRoomPanel.ui.types.ts";

export function resolvePanelData(
  entity: SidePanelEntity | null,
  mode: SidePanelMode | null,
  selectedId: string | null,
  floors: FloorUi[],
  buildingInfo: { id: string; name: string }
): SidePanelFloor | SidePanelRoom | null {
  
  if (!entity || !selectedId) return null;

  // 1. 🏢 FLOOR ENTITY WORKFLOWS
  if (entity === "FLOOR") {

    // 🟩 CASE A: Creating a new floor (selectedId is the PARENT BUILDING ID)
    if (mode === "CREATE") {
      return {
        id: "",
        buildingId: buildingInfo.id,
        floorName: "",
        floorNumber: 0,
        status: "active",
        roomCount: 0,
        totalCapacity: 0,     
        occupiedCount: 0,     
        occupancyPercent: 0,  
        rooms: [],
        buildingName: buildingInfo.name,
      };
    }

    // 🟨 CASE B: Editing/Viewing a floor (selectedId is the actual FLOOR ID)
    const rawFloor = floors.find((f) => String(f.id) === String(selectedId));
    if (!rawFloor) return null;

    return {
      ...rawFloor,
      buildingId: buildingInfo.id,
      buildingName: buildingInfo.name
    };
  }

  // 2. ROOM ENTITY WORKFLOWS
  if (entity === "ROOM") {
    //  CASE A: Creating a new room (selectedId is the PARENT FLOOR ID)
    if (mode === "CREATE") {
      const parentFloor = floors.find((f) => String(f.id) === String(selectedId));
      if (!parentFloor) return null;

      return {
        id: "",
        floorId: parentFloor.id,
        roomName: "",
        roomNumber: "",
        roomType: "single",
        monthlyRent: 0,
        status: "active",
        capacity: 0,
        occupiedCount: 0,   
        occupants: [],      
        floorName: parentFloor.floorName,
        buildingId: buildingInfo.id,
        buildingName: buildingInfo.name
      };
    }

    // 🟨 CASE B: Editing/Viewing a room (selectedId is the actual ROOM ID)
    if (mode === "EDIT" || mode === "VIEW") {
      for (const floor of floors) {
        const rawRoom = floor.rooms?.find((r) => String(r.id) === String(selectedId));
        
        if (rawRoom) {
          return {
            ...rawRoom,
            floorName: floor.floorName,
            buildingId: buildingInfo.id,
            buildingName: buildingInfo.name
          };
        }
      }
    }
  }

  return null;
}