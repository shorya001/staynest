import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useBuildingUI } from "../../BuildingUiContext";
import ActionMenu from "./BuildingActionsMenu";
import { MapPin, Layers, DoorOpen, Building2 } from "lucide-react"; // 🟢 Added Lucide Icons
import { useNavigate } from "react-router-dom";

interface Building {
  id: string;
  name: string;
  city: string;
  state: string;
  floor_count: string;
  room_count: string;
}

interface BuildingTableProps {
  buildings: Building[] | null;
}

export default function BuildingTable({ buildings }: BuildingTableProps) {
  const { openViewMode, openEditMode, openDeleteModal } = useBuildingUI();
  const navigate = useNavigate();

  function handleAction(action: string, building: Building) {
    switch (action) {
      case "view":
        openViewMode(building);
        break;
      case "edit":
        openEditMode(building);
        break;
      case "delete":
        openDeleteModal(building);
        break;
      default:
        break;
    }
  }

  function handleNavigation(building) {
    navigate(`/buildings/${building.id}/floor`);
  }

  if (!buildings || buildings.length === 0) {
    return (
      <div className="p-12 text-center text-muted-foreground text-sm border border-dashed border-border rounded-xl bg-card">
        No buildings available.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden w-full">
      <Table>
        <TableHeader className="bg-muted/40 border-b border-border">
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 pl-5">
              Property Name
            </TableHead>
            <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3">
              Location
            </TableHead>
            <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 text-center">
              Floors
            </TableHead>
            <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 text-center">
              Rooms
            </TableHead>
            <TableHead className="h-11 font-semibold text-foreground text-xs uppercase tracking-wider py-3 text-right pr-5">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {buildings.map((building) => (
            <TableRow
              key={building.id}
              onClick={() => handleNavigation(building)}
              className="hover:bg-muted/40 cursor-pointer transition-colors border-b border-border/60 last:border-0 group"
            >
              {/* PROPERTY NAME */}
              <TableCell className="py-3.5 pl-5 font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 text-orange-500 shrink-0" />
                  <span className="truncate max-w-[200px]">
                    {building.name}
                  </span>
                </div>
              </TableCell>

              {/* LOCATION */}
              <TableCell className="py-3.5 text-sm text-muted-foreground font-medium">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
                  <span className="truncate max-w-[180px]">
                    {building.city || "—"}, {building.state || "—"}
                  </span>
                </div>
              </TableCell>

              {/* FLOOR COUNT */}
              <TableCell className="py-3.5 text-center text-sm font-semibold text-foreground">
                <div className="flex items-center justify-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-muted-foreground/50" />
                  <span>{building.floor_count || "0"}</span>
                </div>
              </TableCell>

              {/* ROOM COUNT */}
              <TableCell className="py-3.5 text-center text-sm font-semibold text-foreground">
                <div className="flex items-center justify-center gap-1.5">
                  <DoorOpen className="h-3.5 w-3.5 text-muted-foreground/50" />
                  <span>{building.room_count || "0"}</span>
                </div>
              </TableCell>

              {/* ACTIONS LAYER */}
              <TableCell
                className="py-3.5 text-right pr-5"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="inline-flex items-center justify-end">
                  <ActionMenu
                    onAction={(action) => handleAction(action, building)}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
