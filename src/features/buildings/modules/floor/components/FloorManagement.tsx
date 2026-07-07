import { useState } from "react";
import type { FloorUi } from "../types/floor.types";
import FloorHeader from "./FloorHeader";
import FloorList from "./FloorList";

interface FloorManagementProps {
  floors: FloorUi[];
  selectedFloor: FloorUi | null;
  onSelectFloor: (floor: FloorUi) => void;
}

function FloorManagement({ floors, selectedFloor, onSelectFloor }: FloorManagementProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("floor-asc");


  const filteredFloors = floors.filter((floor) => {
    // Search Query Match (Checks Floor Name)
    const matchesSearch = floor.floor_name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

 
    const matchesStatus = 
      statusFilter === "all" || 
      String((floor as any).status).toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });


  const sortedFloors = [...filteredFloors].sort((a, b) => {
    if (sortBy === "floor-asc") {
      return Number(a.floor_number) - Number(b.floor_number);
    }
    if (sortBy === "floor-desc") {
      return Number(b.floor_number) - Number(a.floor_number);
    }
    if (sortBy === "name-asc") {
      return a.floor_name.localeCompare(b.floor_name);
    }
    if (sortBy === "name-desc") {
      return b.floor_name.localeCompare(a.floor_name);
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
        onAddFloorClick={() => console.log("Add Floor")} 
      />

      <div className="flex-1 min-h-0 w-full overflow-y-auto pr-1 custom-scrollbar mt-3">
        <FloorList 
          floors={sortedFloors}
          selectedFloor={selectedFloor} 
          onSelectFloor={onSelectFloor} 
        />
      </div>

    </div>
  );
}

export default FloorManagement;