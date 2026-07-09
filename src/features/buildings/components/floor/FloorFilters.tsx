import { SlidersHorizontal, ArrowUpDown } from "lucide-react"; 
import SearchBar from "@/components/shared/SearchBar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FloorFiltersProps {
  searchValue: string; // E.g., User searches "Floor 1" or "Ground"
  onSearchChange: (value: string) => void;
  floorStatusFilter: string; // E.g., Active, Full, Maintenance
  onFloorStatusFilterChange: (value: string) => void;
  sortBy: string; // Numerical sorting
  onSortByChange: (value: string) => void;
}

export default function FloorFilters({
  searchValue,
  onSearchChange,
  floorStatusFilter,
  onFloorStatusFilterChange,
  sortBy,
  onSortByChange,
}: FloorFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between w-full">
      
      {/* 🔍 Search Input - Unified Inside Filters */}
      <div className="w-full sm:flex-1">
        <SearchBar 
          value={searchValue} 
          placeholder="Search Floor by name or number..." 
          onValueChange={onSearchChange} 
        />
      </div>
      
      {/* 🎯 Controls: Floor Operational Status & Floor Sort */}
      <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto shrink-0">
        
        {/* 🏢 Floor Operational Status Filter Dropdown */}
        <Select value={floorStatusFilter} onValueChange={onFloorStatusFilterChange}>
          <SelectTrigger className="w-full sm:w-[140px] h-10 sm:h-9 bg-card text-foreground text-xs font-medium px-2.5 flex items-center justify-between border border-input rounded-md shadow-sm">
            <div className="flex items-center gap-2 truncate">
              <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <SelectValue placeholder="Floor Status" />
            </div>
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="all">All Floors</SelectItem>
            <SelectItem value="active">Active / Available</SelectItem>
            <SelectItem value="full">Fully Occupied</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>

        {/* 📑 Floor Sequence Sorting (Numerical Sort) */}
        <Select value={sortBy} onValueChange={onSortByChange}>
          <SelectTrigger className="w-full sm:w-[140px] h-10 sm:h-9 bg-card text-foreground text-xs font-medium px-2.5 flex items-center justify-between border border-input rounded-md shadow-sm">
            <div className="flex items-center gap-2 truncate">
              <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <SelectValue placeholder="Sort Floors" />
            </div>
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="floor-asc">Lowest First (0 → 3)</SelectItem>
            <SelectItem value="floor-desc">Highest First (3 → 0)</SelectItem>
          </SelectContent>
        </Select>
        
      </div>

    </div>
  );
}