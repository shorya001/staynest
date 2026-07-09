export interface BedDb {
    id: string;
    room_id: string;
    bed_code: string;
    bed_status: "vacant" | "occupied" | "maintenance";
    created_at?: string;
    updated_at?: string;
  }
  
  export interface RoomDb {
    id: string;
    floor_id: string;
    room_number: string;
    room_type: "single" | "double" | "triple" | "four" | "custom";
    monthly_rent: number;
    status: "active" | "inactive";
    created_at?: string;
    updated_at?: string;
    beds?: BedDb[];
  }
  
  export interface FloorDb {
    id: string;
    building_id: string;
    floor_number: number;
    floor_name: string;
    status: "active" | "inactive";
    created_at?: string;
    updated_at?: string;
    rooms?: RoomDb[];
  }
  
  export interface BuildingDetailsDb {
    id: string;
    name: string;
    code: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    status: "active" | "inactive";
    created_at: string;
    updated_at: string;
    floors: FloorDb[];
  }