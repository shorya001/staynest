import type { FloorUi } from "./types/floor.ui.types";
import type { RoomUi } from "./types/room.ui.types";


export type SidePanelEntity = "FLOOR" | "ROOM";
export type SidePanelMode = "CREATE" | "EDIT" | "VIEW";

export interface SidePanelRoom extends RoomUi {
  floorId: string;
  floorName: string;
  buildingId: string;
  buildingName: string;
}

export interface SidePanelFloor extends FloorUi {
  buildingId: string;
  buildingName: string;
}
