import type { RoomUi } from "../../types/room.ui.types";
import type { LayoutType } from "@/types/common.ui.types";
import RoomCardList from "./RoomCardList";
import RoomTable from "./RoomTable";

interface RoomViewProps {
  rooms: RoomUi[];
  layout: LayoutType;
  onSelectRoom: (room: RoomUi) => void;
  onEditRoom: (id: string) => void;
  onDeleteRoom: (id: string) => void;
}

function RoomView({
  rooms,
  layout,
  onSelectRoom,
  onEditRoom,
  onDeleteRoom,
}: RoomViewProps) {
  if (layout === "list") {
    return (
      <RoomTable
        rooms={rooms}
        onSelectRoom={onSelectRoom}
        onEditRoom={onEditRoom}
        onDeleteRoom={onDeleteRoom}
      />
    );
  }

  return (
    <RoomCardList
      rooms={rooms}
      onSelectRoom={onSelectRoom}
      onEditRoom={onEditRoom}
      onDeleteRoom={onDeleteRoom}
    />
  );
}

export default RoomView;
