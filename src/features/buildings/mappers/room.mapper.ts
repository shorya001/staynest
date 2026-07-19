import type { RoomDb } from "../types/building.api.types";
import type {
  RoomFormValues,
  CreateRoomPayload,
  RoomUi,
  UpdateRoomPayload,
} from "../types/room.ui.types";

export function mapRoomDbToUi(room: RoomDb): RoomUi {
  const activeAssignments = (room.room_assignments || []).filter(
    (a) => a.status === "active",
  );

  return {
    id: room.id,
    floorId: room.floor_id,
    roomName: `Room ${room.room_number}`,
    roomNumber: room.room_number,
    roomType: room.room_type,
    rentPerSeat: room.rent_per_seat,
    status: room.status,
    capacity: room.capacity || 0,
    occupiedCount: activeAssignments.length,
    occupants: activeAssignments.map((a) => ({
      assignmentId: a.id,
      tenantId: a.tenant?.id || "",
      name: a.tenant?.full_name || "Unknown",
      moveInDate: a.move_in_date,
    })),
  };
}

export function mapRoomFormToCreatePayload(
  form: RoomFormValues,
  floorId: string,
): CreateRoomPayload {
  return {
    room_number: form.roomNumber,
    room_type: form.roomType,
    capacity: form.capacity,
    rent_per_seat: form.rentPerSeat,
    status: form.status,
    floor_id: floorId,
  };
}

export function mapRoomFormToUpdatePayload(
  form: RoomFormValues,
): UpdateRoomPayload {
  return {
    room_number: form.roomNumber,
    room_type: form.roomType,
    capacity: form.capacity,
    rent_per_seat: form.rentPerSeat,
    status: form.status,
  };
}
