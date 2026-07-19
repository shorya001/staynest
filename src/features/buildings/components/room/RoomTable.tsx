import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
  import ButtonIcon from "@/components/shared/ButtonIcon";
  import { DoorOpen, Users, Edit2, Trash2 } from "lucide-react";
  import type { RoomUi } from "../../types/room.ui.types";
  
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
  
  interface RoomTableProps {
    rooms: RoomUi[];
    onSelectRoom: (room: RoomUi) => void;
    onEditRoom: (id: string) => void;
    onDeleteRoom: (id: string) => void;
  }
  
  export default function RoomTable({
    rooms,
    onSelectRoom,
    onEditRoom,
    onDeleteRoom,
  }: RoomTableProps) {
    if (!rooms || rooms.length === 0) {
      return (
        <div className="p-12 text-center text-muted-foreground text-sm border border-dashed border-border rounded-xl bg-card">
          No rooms match. Click "Add room" to create one.
        </div>
      );
    }
  
    return (
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden w-full">
        <Table>
          <TableHeader className="bg-muted/40 border-b border-border">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 pl-5">
                Room
              </TableHead>
              <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3">
                Type
              </TableHead>
              <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 text-center">
                Status
              </TableHead>
              <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 text-center">
                Tenants
              </TableHead>
              <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 text-right">
                Rent
              </TableHead>
              <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 text-right pr-5">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
  
          <TableBody>
            {rooms.map((room) => {
              const status = getRoomStatus(room);
  
              return (
                <TableRow
                  key={room.id}
                  onClick={() => onSelectRoom(room)}
                  className="hover:bg-muted/40 cursor-pointer transition-colors border-b border-border/60 last:border-0 group"
                >
                  {/* ROOM NUMBER */}
                  <TableCell className="py-3.5 pl-5 font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                    <div className="flex items-center gap-2.5">
                      <DoorOpen className="h-4 w-4 text-orange-500 shrink-0" />
                      <span>Room {room.roomNumber}</span>
                    </div>
                  </TableCell>
  
                  {/* ROOM TYPE */}
                  <TableCell className="py-3.5 text-sm text-muted-foreground font-medium">
                    {ROOM_TYPE_LABELS[room.roomType]}
                  </TableCell>
  
                  {/* STATUS */}
                  <TableCell className="py-3.5 text-center">
                    <span
                      className={`inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full ${status.pillClass}`}
                    >
                      {status.label}
                    </span>
                  </TableCell>
  
                  {/* TENANTS */}
                  <TableCell className="py-3.5 text-center text-sm font-semibold text-foreground">
                    <div className="flex items-center justify-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-muted-foreground/50" />
                      <span>
                        {room.occupiedCount}/{room.capacity}
                      </span>
                    </div>
                  </TableCell>
  
                  {/* RENT */}
                  <TableCell className="py-3.5 text-right text-sm font-semibold text-foreground">
                    ₹{room.rentPerSeat.toLocaleString("en-IN")}
                    <span className="text-xs text-muted-foreground font-normal">/mo</span>
                  </TableCell>
  
                  {/* ACTIONS */}
                  <TableCell
                    className="py-3.5 text-right pr-5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center justify-end gap-1">
                      <ButtonIcon
                        icon={<Edit2 className="h-3.5 w-3.5" />}
                        onClick={() => onEditRoom(room.id)}
                        title="Edit Room"
                      />
                      <ButtonIcon
                        icon={<Trash2 className="h-3.5 w-3.5" />}
                        onClick={() => onDeleteRoom(room.id)}
                        className="hover:text-destructive"
                        title="Delete Room"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    );
  }
  