import SearchBar from "@/components/shared/SearchBar";
import type { FloorUi } from "../../types/floor.ui.types";
import RoomStatsCards from "./RoomStatsCards";
import RoomSortFilters from "./RoomSortFilters";
import type { LayoutOption, LayoutType } from "@/types/common.ui.types";
import type { RoomSortBy, RoomStatusFilter } from "../../types/room.ui.types";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface RoomHeaderProps {
  selectedFloor: FloorUi;
  searchValue: string;
  statusFilter: RoomStatusFilter;
  sortBy: RoomSortBy;
  layout: LayoutType;
  layoutOptions: LayoutOption[];

  onSearchChange: (val: string) => void;
  onStatusFilterChange: (val: RoomStatusFilter) => void;
  onSortByChange: (val: RoomSortBy) => void;
  onLayoutChange: (val: LayoutType) => void;
  onAddRoom:() =>void;
}

function RoomHeader({
  selectedFloor,
  searchValue,
  statusFilter,
  sortBy,
  layout,
  layoutOptions,
  onSearchChange,
  onStatusFilterChange,
  onSortByChange,
  onLayoutChange,
  onAddRoom
}: RoomHeaderProps) {
  return (
    <div className="flex flex-col gap-4 p-3 border-b border-border pb-4 w-full">
      <div className="flex items-center justify-between w-full shrink-0">
        <div className="flex flex-col gap-0.5">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            {selectedFloor.floorName}
          </h2>
          <p className="text-xs font-medium text-muted-foreground/80">
            Floor {selectedFloor.floorNumber} · {selectedFloor.roomCount}{" "}
            {selectedFloor.roomCount === 1 ? "room" : "rooms"} ·{" "}
            {selectedFloor.occupiedCount}/{selectedFloor.totalCapacity} tenants
          </p>
        </div>

        
        <Button
          onClick={onAddRoom}
          variant="default"
          size="default"
          className="px-3"
        >
          <Plus className="h-4 w-4 mr-1" />
          <span>Add</span>
        </Button>

      </div>

      <RoomStatsCards selectedFloor={selectedFloor} />

      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <div className="w-full sm:flex-1">
          <SearchBar value={searchValue} onValueChange={onSearchChange} />
        </div>

        <div className="w-full sm:w-auto">
          <RoomSortFilters
            statusFilter={statusFilter}
            sortBy={sortBy}
            layout={layout}
            layoutOptions={layoutOptions}
            onStatusFilterChange={onStatusFilterChange}
            onSortByChange={onSortByChange}
            onLayoutChange={onLayoutChange}
          />
        </div>
      </div>
    </div>
  );
}

export default RoomHeader;