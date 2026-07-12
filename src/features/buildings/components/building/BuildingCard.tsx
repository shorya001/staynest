import { Building2, MapPin, Layers, DoorOpen, Users } from "lucide-react";
import ActionMenu from "./BuildingActionsMenu";
import { useBuildingUI } from "../../BuildingUiContext";
import { useNavigate } from "react-router-dom";
import { memo } from "react";
import type { BuildingSummaryUi } from "../../types/building.ui.types";

interface BuildingCardProps {
  building: BuildingSummaryUi;
}

function BuildingCard({ building }: BuildingCardProps) {
  const { openViewMode, openEditMode, openDeleteModal } = useBuildingUI();
  const navigate = useNavigate();

  function handleAction(action: string) {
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

  function handleNavigation() {
    navigate(`/buildings/${building.id}/floor`);
  }

  return (
    <div
      onClick={() => handleNavigation()}
      className="group cursor-pointer rounded-2xl border-2 bg-card text-card-foreground overflow-hidden transition-all duration-200 hover:shadow-md border-border"
    >
      <div className="p-4 space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-500 dark:bg-orange-500/20">
              <Building2 className="h-6 w-6" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground leading-tight">
                {building.name}
              </h3>
              <div className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {building.city || "—"}, {building.state || "—"}
                </span>
              </div>
            </div>
          </div>

          <div onClick={(e) => e.stopPropagation()}>
            <ActionMenu onAction={handleAction} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Layers className="h-3.5 w-3.5" />
              <span>Floors</span>
            </div>
            <p className="text-xl font-semibold text-foreground">
              {building.floorCount || "—"}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <DoorOpen className="h-3.5 w-3.5" />
              <span>Rooms</span>
            </div>
            <p className="text-xl font-semibold text-foreground">
              {building.roomCount || "—"}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Users className="h-3.5 w-3.5" />
              <span>Occ.</span>
            </div>
            <p className="text-lg font-semibold text-foreground">
              {building.totalCapacity > 0
                ? `${Math.round((building.occupiedCount / building.totalCapacity) * 100)}%`
                : "—"}
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default memo(BuildingCard);
