import { SlidersHorizontal, ArrowUpDown } from "lucide-react"; 
import SearchBar from "@/components/shared/SearchBar";
import ToggleLayout from "@/features/buildings/ToggleLayout";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface BuildingFiltersProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  cityFilter: string;
  onCityFilterChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  layout: "card" | "list";
  onLayoutChange: (value: "card" | "list") => void;
  layoutOptions: Array<{ value: string; icon: any }>;
}

export default function BuildingFilters({
    searchValue,
    onSearchChange,
    cityFilter,
    onCityFilterChange,
    sortBy,
    onSortByChange,
    layout,
    onLayoutChange,
    layoutOptions,
  }: BuildingFiltersProps) {
    return (
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between w-full">
        
        <div className="w-full sm:flex-1 sm:max-w-xl">
          <SearchBar 
            value={searchValue} 
            placeholder="Search Building by name..." 
            onValueChange={onSearchChange} 
          />
        </div>
        
        <div className="grid grid-cols-3 sm:flex items-center gap-2 w-full sm:w-auto shrink-0">
          
          {/* City Filter Dropdown */}
          <Select value={cityFilter} onValueChange={onCityFilterChange}>
            <SelectTrigger className="w-full sm:w-[140px] h-10 sm:h-9 bg-card text-foreground text-xs font-medium px-2.5 flex items-center justify-between border border-input rounded-md shadow-sm">
              <div className="flex items-center gap-2 truncate">
                <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <SelectValue placeholder="City" />
              </div>
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="Delhi">Delhi</SelectItem>
              <SelectItem value="Bangalore">Bangalore</SelectItem>
            </SelectContent>
          </Select>
  
          {/* Sorting Engine Dropdown */}
          <Select value={sortBy} onValueChange={onSortByChange}>
            <SelectTrigger className="w-full sm:w-[140px] h-10 sm:h-9 bg-card text-foreground text-xs font-medium px-2.5 flex items-center justify-between border border-input rounded-md shadow-sm">
              <div className="flex items-center gap-2 truncate">
                <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <SelectValue placeholder="Sort" />
              </div>
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="name-asc">A-Z</SelectItem>
              <SelectItem value="name-desc">Z-A</SelectItem>
              <SelectItem value="rooms-desc">Rooms</SelectItem>
            </SelectContent>
          </Select>
  
          {/* View Toggle Layout Switcher */}
          <div className="border border-input sm:border-none bg-card sm:bg-transparent rounded-md px-1 sm:pl-2 sm:border-l h-10 sm:h-9 flex items-center justify-center">
            <ToggleLayout 
              options={layoutOptions} 
              value={layout} 
              onValueChange={(e) => onLayoutChange(e as any)} 
            />
          </div>
          
        </div>
  
      </div>
    );
  }