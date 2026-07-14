import ButtonIcon from "@/components/shared/ButtonIcon";
import { Edit2, Trash2, Users } from "lucide-react";
import type { RoomUi } from "../../types/room.ui.types";

interface RoomCardProps {
  room: RoomUi;
  onEdit: () => void;
  onDelete: () => void;
  onCardSelect: () => void;
}

interface RoomStatusInfo {
  label: string;
  pillClass: string;
}

function getRoomStatus(room: RoomUi): RoomStatusInfo {
  if (room.occupiedCount === 0) {
    return {
      label: "Vacant",
      pillClass:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    };
  }
  if (room.occupiedCount >= room.capacity) {
    return {
      label: "Full",
      pillClass:
        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    };
  }
  return {
    label: "Partial",
    pillClass:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  };
}

const ROOM_TYPE_LABELS: Record<RoomUi["roomType"], string> = {
  single: "Single Occupancy",
  double: "Double Sharing",
  triple: "Triple Sharing",
  four: "Four Sharing",
  custom: "Custom Sharing",
};

export default function RoomCard({
  room,
  onEdit,
  onDelete,
  onCardSelect,
}: RoomCardProps) {
  const status = getRoomStatus(room);
  const roomTypeLabel = ROOM_TYPE_LABELS[room.roomType];

  return (
    <div
      onClick={onCardSelect}
      className="group rounded-xl border border-border bg-card p-4 cursor-pointer transition-all duration-200 hover:border-primary/30 hover:shadow-sm"
    >
      {/* Title row: room number + status pill + rent */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="text-sm font-bold text-foreground truncate">
            Room {room.roomNumber}
          </h3>
          <span
            className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${status.pillClass}`}
          >
            {status.label}
          </span>
        </div>

        <div className="text-right shrink-0">
          <p className="text-sm font-bold text-foreground leading-none">
            ₹{room.monthlyRent.toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-muted-foreground mt-0.5">/month</p>
        </div>
      </div>

      {/* Room type */}
      <p className="text-xs text-muted-foreground mt-1">{roomTypeLabel}</p>

      <div className="border-t border-border my-3" />

      {/* Footer: tenant count + actions */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5" />
          {room.occupiedCount}/{room.capacity} tenants
        </span>

        <div
          className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          <ButtonIcon
            icon={<Edit2 className="h-3.5 w-3.5" />}
            onClick={onEdit}
            title="Edit Room"
          />
          <ButtonIcon
            icon={<Trash2 className="h-3.5 w-3.5" />}
            onClick={onDelete}
            className="hover:text-destructive"
            title="Delete Room"
          />
        </div>
      </div>
    </div>
  );
}
