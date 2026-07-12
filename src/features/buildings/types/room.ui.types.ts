  export interface RoomUi {
    id: string;
    floorId: string;
    roomName: string;
    roomNumber: string;
    roomType: "single" | "double" | "triple" | "four" | "custom";
    monthlyRent: number;
    status: "active" | "inactive";
    capacity: number;
  }