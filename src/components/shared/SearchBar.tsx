import { HiSearch } from "react-icons/hi";
import { Input } from "../ui/input";


type SearchBarProps = {
    value:string;
    placeholder?:string;
    onValueChange:(value:string)=>void;
   }
   
function SearchBar({value,onValueChange,placeholder}:SearchBarProps) {
 
  return (
    <div className="relative w-full">
      <HiSearch
        className="absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type="search"
        value={value}
        onChange={(e)=>onValueChange(e.target.value)}
        placeholder={placeholder || 'Search...'}
        className="pl-10 h-8"
        
      />
    </div>
  );
}

export default SearchBar;