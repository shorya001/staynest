export interface RoomDb {
  id: string;
  floor_id: string;
  room_number: string; // e.g., "G102"
  room_type: "single" | "double" | "triple" | "four" | "custom";
  monthly_rent: number;
  status: "active" | "inactive";
  created_at?: string;
  updated_at?: string;

  // 🟢 Relation: Rooms ke andar beds embed hongi
  beds?: BedDb[];
}

export interface BedDb {
  id: string;
  room_id: string;
  bed_code: string; // e.g., "G102-A"
  bed_status: "vacant" | "occupied" | "maintenance";
  created_at?: string;
  updated_at?: string;
}
