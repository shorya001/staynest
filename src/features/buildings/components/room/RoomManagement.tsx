import { useState } from "react";
import RoomHeader from "./RoomHeader";
import RoomView from "./RoomView";

import type { RoomSortBy, RoomStatusFilter, RoomUi } from "../../types/room.ui.types";
import type { FloorUi } from "../../types/floor.ui.types";
import type { LayoutType } from "@/types/common.ui.types";
import { DEFAULT_LAYOUT_OPTIONS } from "@/constants/ui.constants";

interface RoomManagementProps {
  selectedFloor: FloorUi | null;
  onSelectRoom: (room: RoomUi) => void;
  onEditRoom: (id: string) => void;
  onDeleteRoom: (id: string) => void;
  onAddRoom : ()=>void;
}

function RoomManagement({ selectedFloor ,onSelectRoom, onEditRoom  , onDeleteRoom , onAddRoom }: RoomManagementProps) {
  const [searchValue, setSearchValue] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<RoomStatusFilter>("all");
  const [sortBy, setSortBy] = useState<RoomSortBy>("room_number_asc");
  const [layout, setLayout] = useState<LayoutType>("card");

  if (selectedFloor === null) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-sm text-muted-foreground">
        Please select a floor to view details.
      </div>
    );
  }
  
  const filteredRooms = selectedFloor.rooms.filter((room) => {
    const matchesSearch = room.roomName.toLowerCase().includes(searchValue.toLowerCase());
  
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "vacant" && room.occupiedCount === 0) ||
      (statusFilter === "partial" && room.occupiedCount > 0 && room.occupiedCount < room.capacity) ||
      (statusFilter === "occupied" && room.occupiedCount >= room.capacity);
  
    return matchesSearch && matchesStatus;
  });
  
  const processedRooms = [...filteredRooms].sort((a, b) => {
    switch (sortBy) {
      case "room_number_asc":
        return a.roomNumber.localeCompare(b.roomNumber, undefined, { numeric: true });
      case "rent_asc":
        return a.rentPerSeat - b.rentPerSeat;
      case "rent_desc":
        return b.rentPerSeat - a.rentPerSeat;
      case "capacity_desc":
        return b.capacity - a.capacity;
      default:
        return 0;
    }
  });

  return (
    <>
    <RoomHeader
      selectedFloor={selectedFloor}
      searchValue={searchValue}
      statusFilter={statusFilter}
      sortBy={sortBy}
      layout={layout}
      layoutOptions={DEFAULT_LAYOUT_OPTIONS}
      onSearchChange={setSearchValue}
      onStatusFilterChange={setStatusFilter}
      onSortByChange={setSortBy}
      onLayoutChange={setLayout}
      onAddRoom={onAddRoom}
    />

    <RoomView
      rooms={processedRooms}
      layout={layout}
      onSelectRoom={onSelectRoom}
      onEditRoom={onEditRoom}
      onDeleteRoom={onDeleteRoom}
    />
    </>
  );
}

export default RoomManagement;