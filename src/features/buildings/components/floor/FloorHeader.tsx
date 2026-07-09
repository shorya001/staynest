import SearchBar from "@/components/shared/SearchBar";
import { Button } from "@/components/ui/button";
import { Plus, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FloorHeaderProps {
  totalFloors: number;
  totalBeds: number;
  occupiedBeds: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  floorStatusFilter: string;
  onFloorStatusFilterChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  onAddFloorClick: () => void;
}

function FloorHeader({
  totalFloors,
  totalBeds,
  occupiedBeds,
  onAddFloorClick,
  searchQuery,
  onSearchChange,
  floorStatusFilter,
  onFloorStatusFilterChange,
  sortBy,
  onSortByChange,
}: FloorHeaderProps) {
  
  return (
    <div className="flex flex-col gap-3.5 p-3 border-b border-border pb-4  w-full">
      
      {/* 🔝 ROW 1: Title/Stats and Add Button */}
      <div className="flex items-center justify-between w-full shrink-0">
        <div className="flex flex-col gap-0.5">
          <h2 className="text-sm font-medium tracking-tight text-foreground">
            Floors
          </h2>
          <p className="text-xs font-medium text-muted-foreground/80">
            {totalFloors} {totalFloors === 1 ? "floor" : "floors"} · {occupiedBeds}/{totalBeds} occupied
          </p>
        </div>

        <Button
          onClick={onAddFloorClick}
          variant="default"
          size="default"
          className="px-3"
        >
          <Plus className="h-4 w-4 mr-1" />
          <span>Add</span>
        </Button>
      </div>

      {/* 🔍 ROW 2: Search Bar */}
      <div className="w-full">
        <SearchBar 
          value={searchQuery} 
          placeholder="Search floor number or name..." 
          onValueChange={onSearchChange} 
        />
      </div>
        
      {/* 🎯 ROW 3: Filters & Sort (🟢 Now strictly 50-50 evenly split across all screen sizes) */}
      <div className="grid grid-cols-2 gap-2 w-full">
        
        {/* 🏢 Floor Operational Status Filter */}
        <Select value={floorStatusFilter} onValueChange={onFloorStatusFilterChange}>
          {/* 🟢 Removed 'sm:w-[150px]' and forced 'w-full' for perfect even split */}
          <SelectTrigger className="w-full h-9 bg-card text-foreground text-xs font-medium px-2.5 flex items-center justify-between border border-input rounded-md shadow-sm">
            <div className="flex items-center gap-2 truncate">
              <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <SelectValue placeholder="Status" />
            </div>
          </SelectTrigger>
          <SelectContent align="start" className="w-(--radix-select-trigger-width)">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="full">Fully Occupied</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>

        {/* 📑 Floor Sequence Sorting */}
        <Select value={sortBy} onValueChange={onSortByChange}>
          {/* 🟢 Removed 'sm:w-[150px]' and forced 'w-full' for perfect even split */}
          <SelectTrigger className="w-full h-9 bg-card text-foreground text-xs font-medium px-2.5 flex items-center justify-between border border-input rounded-md shadow-sm">
            <div className="flex items-center gap-2 truncate">
              <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <SelectValue placeholder="Sort" />
            </div>
          </SelectTrigger>
          <SelectContent align="end" className="`w-(--radix-select-trigger-width)`">
            <SelectItem value="floor-asc">Lowest First</SelectItem>
            <SelectItem value="floor-desc">Highest First</SelectItem>
          </SelectContent>
        </Select>
        
      </div>
      
    </div>
  );
}

export default FloorHeader;