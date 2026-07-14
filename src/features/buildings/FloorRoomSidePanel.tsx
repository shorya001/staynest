import { useEffect, useState } from "react";
import SidePanel from "@/components/shared/SidePanel.tsx";
import { Button } from "@/components/ui/button.tsx";
import FloorForm from "./components/floor/FloorForm.tsx";
import RoomForm from "./components/room/RoomForm.tsx";
import { Building2 } from "lucide-react";
import useCreateFloor from "./hooks/useCreateFloor.ts";
import type { FloorFormValues } from "./types/floor.ui.types.ts";
import type {SidePanelEntity,SidePanelFloor,SidePanelMode,SidePanelRoom} from "./floorRoomPanel.ui.types.ts";

export interface FloorRoomSidePanelProps {
  entity: SidePanelEntity | null;
  mode: SidePanelMode | null; // "CREATE" or "EDIT"
  data: SidePanelFloor | SidePanelRoom | null;
  onClose: () => void;
}

function FloorRoomSidePanel({
  entity,
  mode,
  data,
  onClose,
}: FloorRoomSidePanelProps) {
  const isPanelOpen = entity !== null && mode !== null;

  // Cache states to keep text steady during close slide animations
  const [displayEntity, setDisplayEntity] = useState<SidePanelEntity | null>(
    entity,
  );
  const [displayMode, setDisplayMode] = useState<SidePanelMode | null>(mode);
  const { createFloor, isPending: isCreating } = useCreateFloor();
  useEffect(() => {
    if (entity && mode) {
      setDisplayEntity(entity);
      setDisplayMode(mode);
    }
  }, [entity, mode]);

  const buildingName = (data as any)?.buildingName || "Property Workspace";
  const isCreateMode = displayMode === "CREATE";

  function handleCreateFloor(floorFormValue: FloorFormValues) {
    
    const buildingId = (data as SidePanelFloor)?.buildingId;
    createFloor(
      { ...floorFormValue, buildingId },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  }

  const entityLabels: Record<SidePanelEntity, string> = {
    FLOOR: "Floor",
    ROOM: "Room",
  };

  const currentLabel = displayEntity ? entityLabels[displayEntity] : "";
  const isDisabled = isCreating;

  return (
    <SidePanel open={isPanelOpen} onOpenChange={onClose}>
      <SidePanel.Content>
        {/* HEADER */}
        <SidePanel.Header>
          <SidePanel.Title>
            {isCreateMode
              ? `Add New ${currentLabel}`
              : `Edit ${currentLabel} Details`}
          </SidePanel.Title>
          <SidePanel.Description>
            {isCreateMode
              ? `Fill metadata to register a new ${currentLabel.toLowerCase()} layer.`
              : `Update your operational ${currentLabel.toLowerCase()} configuration parameters.`}
          </SidePanel.Description>
        </SidePanel.Header>

        {/* BODY */}
        <SidePanel.Body>
          {buildingName && (
            <div className="rounded-xl border border-border bg-muted/40 p-4 shadow-sm mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
                  <Building2 className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block">
                    Property Scope
                  </span>
                  <span className="text-sm font-semibold truncate block mt-0.5">
                    {buildingName}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ⚡ DYNAMIC CONDITIONAL INJECTIONS */}
          {entity === "FLOOR" && (
            <FloorForm
              key={(data as SidePanelFloor)?.id || "create-floor"}
              floor={data as SidePanelFloor}
              isDisabled={isDisabled}
              onSubmit={handleCreateFloor}
            />
          )}

          {entity === "ROOM" && (
            <RoomForm
              key={(data as SidePanelRoom)?.id || "create-room"}
              room={data as SidePanelRoom}
              mode={mode!}
              onClose={onClose}
            />
          )}
        </SidePanel.Body>

        {/* ACTIONS FOOTER */}
        <SidePanel.Footer className="flex flex-row gap-2 border-t pt-4 w-full">
          <Button
            type="button"
            variant="outline"
            className="w-1/2 h-10 sm:h-9 text-xs font-semibold"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="layout-panel-form"
            className="w-1/2 h-10 sm:h-9 text-xs font-semibold bg-orange-600 hover:bg-orange-700 text-white"
          >
            {isCreateMode ? `Create ${currentLabel}` : "Save Changes"}
          </Button>
        </SidePanel.Footer>
      </SidePanel.Content>
    </SidePanel>
  );
}

export default FloorRoomSidePanel;
