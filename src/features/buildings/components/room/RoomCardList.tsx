import type { RoomUi } from "../../types/room.ui.types";
import RoomCard from "./RoomCard";

interface RoomCardListProps {
  rooms: RoomUi[];
  onSelectRoom: (room: RoomUi) => void;
  onEditRoom: (id: string) => void;
  onDeleteRoom: (id: string) => void;
}

export default function RoomCardList({ rooms, onSelectRoom, onEditRoom, onDeleteRoom }: RoomCardListProps) {
  if (rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-16 text-sm text-muted-foreground border border-dashed border-border rounded-xl">
        No rooms match. Click "Add room" to create one.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 sm:p-3 xl:grid-cols-3 gap-3 p-2">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          onCardSelect={() => onSelectRoom(room)}
          onEdit={() => onEditRoom(room.id)}
          onDelete={() => onDeleteRoom(room.id)}
        />
      ))}
    </div>
  );
}