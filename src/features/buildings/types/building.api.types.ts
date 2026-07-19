import type { RoomType } from "../constants/room.constants";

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
  tenant?: TenantSummaryDb; 
}

export interface RoomDb {
  id: string;
  floor_id: string;
  room_number: string;
  room_type:RoomType;
  rent_per_seat: number;
  status: "active" | "inactive";
  created_at?: string;
  updated_at?: string;
  capacity: number;
  occupied_count?: number;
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

export interface TenantSummaryDb {
  id: string;
  full_name: string;
  phone: string | null;
}