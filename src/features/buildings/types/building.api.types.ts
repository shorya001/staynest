export interface TenantDb {
  id: string;
  full_name: string;
  phone: string | null;
  email: string | null;
  status: "active" | "inactive" | "blacklisted";
  created_at?: string;
  updated_at?: string;
}

export interface RoomAssignmentDb {
  id: string;
  room_id: string;
  tenant_id: string;
  status: "active" | "vacated";
  move_in_date: string;
  move_out_date: string | null;
  created_at?: string;
  updated_at?: string;
  tenant?: TenantDb;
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

  // ✅ Matches rooms.capacity column (max tenants this room can hold)
  capacity: number;

  // ✅ Derived count of currently active room_assignments for this room
  //    (populated by your API query/view, not a stored DB column)
  occupied_count?: number;

  // ✅ Optional: full list of active assignments, if your API returns them nested
  room_assignments?: RoomAssignmentDb[];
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

// ✅ NEW: matches the buildings_summary VIEW exactly (not the buildings table)
export interface BuildingSummaryDb {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  status: "active" | "inactive";
  floor_count: number;
  room_count: number;
  total_capacity: number;
  occupied_count: number;
  vacant_count: number;
}