export type RoomStatusFilter = "all" | "vacant" | "partial" | "occupied";
export type RoomSortBy = "room_number_asc" | "rent_asc" | "rent_desc" | "capacity_desc";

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
    roomType: "single" | "double" | "triple" | "four" | "custom";
    monthlyRent: number;
    status: "active" | "inactive";
    capacity: number;
    occupiedCount: number;
    occupants: RoomOccupantUi[];
  }