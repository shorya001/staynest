import type { RoomUi } from "./room.ui.types";

export interface FloorUi {
  id: string;
  buildingId: string;
  floorName: string;
  floorNumber: number;
  status: "active" | "inactive";
  roomCount: number;
  totalCapacity: number;
  occupiedCount: number;
  occupancyPercent: number;
  rooms: RoomUi[];
}

export interface FloorFormValues {
  floorName: string;
  floorNumber: number;
}

export interface CreateFloorPayload {
  floor_name: string;
  floor_number: number;
  building_id:string;
}

export interface updateFloorPayload{
  floor_name: string;
  floor_number: number;
  building_id:string;
}