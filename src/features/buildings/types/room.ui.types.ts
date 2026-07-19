export type RoomStatusFilter = "all" | "vacant" | "partial" | "occupied";
export type RoomSortBy = "room_number_asc" | "rent_asc" | "rent_desc" | "capacity_desc";
export type RoomType = "single" | "double" | "triple" | "four" | "custom";

export interface RoomOccupantUi {
  assignmentId: string;
  tenantId: string;
  name: string;
  moveInDate: string;
}

export interface RoomUi {
    id: string;
    floorId: string;
    roomName: string;
    roomNumber: string;
    roomType: RoomType;
    rentPerSeat: number;
    status: "active" | "inactive";
    capacity: number;
    occupiedCount: number;
    occupants: RoomOccupantUi[];
  }

export type RoomFormValues = Pick<
  RoomUi,
  | "roomName"
  | "roomNumber"
  | "roomType"
  | "capacity"
  | "rentPerSeat"
  | "status"
> & {
  id?: string;
};

export interface CreateRoomPayload {
  room_number: string;
  room_type: RoomType;
  capacity: number;
  rent_per_seat: number;
  status: "active" | "inactive";
  floor_id: string;
}

export interface UpdateRoomPayload {
  room_number: string;
  room_type: RoomType;
  capacity: number;
  rent_per_seat: number;
  status: "active" | "inactive";
}