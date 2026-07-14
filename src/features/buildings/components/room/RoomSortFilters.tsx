import ToggleLayout from "@/components/shared/ToggleLayout";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { LayoutOption, LayoutType } from "@/types/common.ui.types";
import { ArrowUpDown, SlidersHorizontal } from "lucide-react";
import type { RoomSortBy, RoomStatusFilter } from "../../types/room.ui.types";

interface RoomSortFiltersProps {
  statusFilter: RoomStatusFilter;
  sortBy: RoomSortBy;
  layout: LayoutType;
  layoutOptions: LayoutOption[];
  onStatusFilterChange: (val: RoomStatusFilter) => void;
  onSortByChange: (val: RoomSortBy) => void;
  onLayoutChange: (val: LayoutType) => void;
}

function RoomSortFilters({
  statusFilter,
  sortBy,
  layout,
  layoutOptions,
  onStatusFilterChange,
  onSortByChange,
  onLayoutChange,
}: RoomSortFiltersProps) {
  return (
    <div className="flex w-full gap-2 sm:w-auto">
      <div className="flex-1 sm:flex-none">
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger className="w-full sm:w-[140px] h-10 sm:h-9 bg-card text-foreground text-xs font-medium px-2.5 border border-input rounded-md shadow-sm">
            <div className="flex items-center gap-2 truncate">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <SelectValue placeholder="Status" />
            </div>
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="vacant">Vacant</SelectItem>
            <SelectItem value="partial">Partial</SelectItem>
            <SelectItem value="occupied">Occupied</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 sm:flex-none">
        <Select value={sortBy} onValueChange={onSortByChange}>
          <SelectTrigger className="w-full sm:w-[140px] h-10 sm:h-9 bg-card text-foreground text-xs font-medium px-2.5 border border-input rounded-md shadow-sm">
            <div className="flex items-center gap-2 truncate">
              <ArrowUpDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <SelectValue placeholder="Sort" />
            </div>
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="room_number_asc">Room Number</SelectItem>
            <SelectItem value="rent_asc">Rent (low to high)</SelectItem>
            <SelectItem value="rent_desc">Rent (high to low)</SelectItem>
            <SelectItem value="capacity_desc">Largest Capacity</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ToggleLayout value={layout} options={layoutOptions} onValueChange={onLayoutChange} />
    </div>
  );
}

export default RoomSortFilters;