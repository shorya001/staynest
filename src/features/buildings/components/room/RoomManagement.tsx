import { useState } from "react";
import type { FloorUi } from "../../types/floor.ui.types";
import RoomHeader from "./RoomHeader";
import type { LayoutType } from "@/types/common.ui.types";
import { DEFAULT_LAYOUT_OPTIONS } from "@/constants/ui.constants";
import RoomList from "./RoomCardList";
import type { RoomSortBy, RoomStatusFilter } from "../../types/room.ui.types";

interface RoomManagementProps {
  selectedFloor: FloorUi | null;
}

function RoomManagement({ selectedFloor }: RoomManagementProps) {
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
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchValue.toLowerCase());
  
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
        return a.monthlyRent - b.monthlyRent;
      case "rent_desc":
        return b.monthlyRent - a.monthlyRent;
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
    />

    <RoomList rooms={processedRooms}/>
    </>
  );
}

export default RoomManagement;