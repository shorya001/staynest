import { useState } from "react";
import FloorHeader from "./FloorHeader";
import FloorList from "./FloorList";
import type { FloorUi } from "../../types/floor.ui.types";

interface FloorManagementProps {
  floors: FloorUi[];
  selectedFloor: FloorUi | null;
  onSelectFloor: (floor: FloorUi) => void;
  onAddFloor: () => void;
  onEditFloor: (id: string) => void;
}

function FloorManagement({ 
  floors, 
  selectedFloor, 
  onSelectFloor,
  onAddFloor,
  onEditFloor
}: FloorManagementProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("floor-asc");

  // Search Query Match (Checks Floor Name)
  const filteredFloors = floors.filter((floor) => {
    const matchesSearch = floor.floorName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesStatus = 
      statusFilter === "all" || 
      String((floor as any).status).toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  // Sort Logic
  const sortedFloors = [...filteredFloors].sort((a, b) => {
    if (sortBy === "floor-asc") {
      return Number(a.floorNumber) - Number(b.floorNumber);
    }
    if (sortBy === "floor-desc") {
      return Number(b.floorNumber) - Number(a.floorNumber);
    }
    if (sortBy === "name-asc") {
      return a.floorName.localeCompare(b.floorName);
    }
    if (sortBy === "name-desc") {
      return b.floorName.localeCompare(a.floorName);
    }
    return 0;
  });

  const totalFloors = floors.length;
  const totalRoomsCombined = floors.reduce((sum, floor) => sum + (floor.roomCount || 0), 0);

  return (
    <div className="flex flex-col h-full max-h-full w-full overflow-hidden">
      
      <FloorHeader 
        totalFloors={totalFloors} 
        totalBeds={totalRoomsCombined} 
        occupiedBeds={0} 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        floorStatusFilter={statusFilter}                
        onFloorStatusFilterChange={setStatusFilter} 
        sortBy={sortBy}                                                   
        onSortByChange={setSortBy}                  
        onAddFloorClick={onAddFloor}
      />

      <div className="flex-1 min-h-0 w-full overflow-y-auto pr-1 custom-scrollbar mt-3">
        <FloorList 
          floors={sortedFloors}
          selectedFloor={selectedFloor} 
          onSelectFloor={onSelectFloor} 
          onEditFloor={onEditFloor} 
        />
      </div>

    </div>
  );
}

export default FloorManagement;