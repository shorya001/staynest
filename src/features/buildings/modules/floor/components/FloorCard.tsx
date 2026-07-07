import ButtonIcon from "@/components/shared/ButtonIcon";
import { LucideLayers, Edit2, Trash2 } from "lucide-react";

interface FloorCardProps {
  floor: {
    floor_name: string;
    floor_number: number | string;
  };
  isSelected: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onCardSelect: () => void;
}

export default function FloorCard({
  floor,
  isSelected,
  onEdit,
  onDelete,
  onCardSelect,
}: FloorCardProps) {
  return (
    <div
      onClick={onCardSelect}
      className={`group relative flex items-center justify-between rounded-xl p-3 border transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md
        ${
          isSelected
            ? "border-primary bg-primary/5 text-foreground font-medium shadow-sm"
            : "border-border bg-card text-card-foreground hover:border-primary/20"
        }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`flex items-center justify-center border p-2.5 rounded-lg shrink-0 transition-colors duration-200
          ${
            isSelected
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-input bg-muted/50 group-hover:bg-primary/5 group-hover:border-primary/20 text-muted-foreground group-hover:text-primary"
          }`}
        >
          <LucideLayers className="h-4 w-4 transition-colors duration-200" />
        </div>

        <div className="flex flex-col min-w-0">
          <span className="text-sm font-semibold tracking-tight text-foreground truncate">
            {floor.floor_name}
          </span>
          <span
            className={`text-xs ${isSelected ? "text-primary/80 font-medium" : "text-muted-foreground/80"}`}
          >
            Level {floor.floor_number}
          </span>
        </div>
      </div>

      <div
        className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <ButtonIcon
          icon={<Edit2 className="h-3.5 w-3.5" />}
          onClick={() => onEdit?.()}
          title="Edit Floor"
        />
        <ButtonIcon
          icon={<Trash2 className="h-3.5 w-3.5" />}
          onClick={() => onDelete?.()}
          className="hover:text-destructive" 
          title="Delete Floor"
        />
      </div>
    </div>
  );
}
