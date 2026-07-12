import type { FloorUi } from "../../types/floor.ui.types";
import FloorCard from "./FloorCard";

interface FloorListProps {
  floors: FloorUi[];
  selectedFloor: FloorUi | null;
  onSelectFloor: (floor: FloorUi) => void;
  onEditFloor: (id: string) => void; 
}

export default function FloorList({ 
  floors, 
  selectedFloor, 
  onSelectFloor,
  onEditFloor 
}: FloorListProps) {
  return (
    <div className="flex flex-col gap-3 w-full h-auto pb-6 p-2">
      {floors.map((floor) => {
        const isSelected = String(selectedFloor?.id) === String(floor.id);

        return (
          <FloorCard 
            key={floor.id || String(floor.floorNumber)} 
            floor={floor} 
            isSelected={isSelected}
            onCardSelect={() => onSelectFloor(floor)}
            onEdit={() => onEditFloor(floor.id)} 
            onDelete={() => console.log("Delete floor:", floor.id)}
          />
        );
      })}
    </div>
  );
}