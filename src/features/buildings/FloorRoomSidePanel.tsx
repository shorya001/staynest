import { useEffect, useState } from "react";
import SidePanel from "@/components/shared/SidePanel.tsx";
import { Button } from "@/components/ui/button.tsx";
import FloorForm from "./components/floor/FloorForm.tsx";
import RoomForm from "./components/room/RoomForm.tsx";
import { Building2 } from "lucide-react";
import useCreateFloor from "./hooks/useCreateFloor.ts";
import type { FloorFormValues } from "./types/floor.ui.types.ts";
import type { SidePanelEntity, SidePanelFloor, SidePanelMode, SidePanelRoom } from "./floorRoomPanel.ui.types.ts";
import useUpdateFloor from "./hooks/useUpdateFloor.ts";
import type { RoomFormValues } from "./types/room.ui.types.ts";
import useCreateRoom from "./hooks/useCreateRoom.ts";
import useUpdateRoom from "./hooks/useUpdateRoom.ts";

export interface FloorRoomSidePanelProps {
  entity: SidePanelEntity | null;
  mode: SidePanelMode | null;
  data: SidePanelFloor | SidePanelRoom | null;
  onClose: () => void;
}

function FloorRoomSidePanel({ entity, mode, data, onClose }: FloorRoomSidePanelProps) {
  const isPanelOpen = entity !== null && mode !== null;

  const [displayEntity, setDisplayEntity] = useState<SidePanelEntity | null>(entity);
  const [displayMode, setDisplayMode] = useState<SidePanelMode | null>(mode);

  const { createFloor, isPending: isCreatingFloor } = useCreateFloor();
  const { editFloor, isPending: isEditingFloor } = useUpdateFloor();
  const { createRoom, isPending: isCreatingRoom } = useCreateRoom();
  const { editRoom, isPending: isEditingRoom } = useUpdateRoom();

  useEffect(() => {
    if (entity && mode) {
      setDisplayEntity(entity);
      setDisplayMode(mode);
    }
  }, [entity, mode]);

  const buildingName = (data as any)?.buildingName || "Property Workspace";
  const isCreateMode = displayMode === "CREATE";

  function handleFloorSubmit(formValues: FloorFormValues) {
    const buildingId = (data as SidePanelFloor)?.buildingId;
    if (!buildingId) return;

    if (isCreateMode) {
      createFloor({ ...formValues, buildingId }, { onSuccess: onClose });
    } else {
      const floorId = (data as SidePanelFloor)?.id;
      if (!floorId) return;
      editFloor({ ...formValues, floorId, buildingId }, { onSuccess: onClose });
    }
  }
 
  function handleRoomSubmit(formValues: RoomFormValues) {
    const floorId = (data as SidePanelRoom)?.floorId;
    if (!floorId) return;
  
    if (isCreateMode) {
      createRoom({ ...formValues, floorId }, { onSuccess: onClose });
    } else {
      const roomId = (data as SidePanelRoom)?.id;
      if (!roomId) return;
      editRoom({ ...formValues, roomId }, { onSuccess: onClose });
    }
  }

  const entityLabels: Record<SidePanelEntity, string> = {
    FLOOR: "Floor",
    ROOM: "Room",
  };

  const currentLabel = displayEntity ? entityLabels[displayEntity] : "";
  const isDisabled = isCreatingFloor || isEditingFloor || isCreatingRoom || isEditingRoom;

  return (
    <SidePanel open={isPanelOpen} onOpenChange={onClose}>
      <SidePanel.Content>
        <SidePanel.Header>
          <SidePanel.Title>
            {isCreateMode ? `Add New ${currentLabel}` : `Edit ${currentLabel} Details`}
          </SidePanel.Title>
          <SidePanel.Description>
            {isCreateMode
              ? `Fill metadata to register a new ${currentLabel.toLowerCase()} layer.`
              : `Update your operational ${currentLabel.toLowerCase()} configuration parameters.`}
          </SidePanel.Description>
        </SidePanel.Header>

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
                  <span className="text-sm font-semibold truncate block mt-0.5">{buildingName}</span>
                </div>
              </div>
            </div>
          )}

          {entity === "FLOOR" && (
            <FloorForm
              key={(data as SidePanelFloor)?.id || "create-floor"}
              floor={data as SidePanelFloor}
              isDisabled={isDisabled}
              onSubmit={handleFloorSubmit}
            />
          )}

          {entity === "ROOM" && (
            <RoomForm
              key={(data as SidePanelRoom)?.id || "create-room"}
              room={data as SidePanelRoom}
              isDisabled={isDisabled}
              onSubmit={handleRoomSubmit}
            />
          )}
        </SidePanel.Body>

        <SidePanel.Footer className="flex flex-row gap-2 border-t pt-4 w-full">
          <Button type="button" variant="outline" className="w-1/2 h-10 sm:h-9 text-xs font-semibold" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="layout-panel-form"
            disabled={isDisabled}
            className="w-1/2 h-10 sm:h-9 text-xs font-semibold bg-orange-600 hover:bg-orange-700 text-white"
          >
            {isDisabled ? "Saving..." : isCreateMode ? `Create ${currentLabel}` : "Save Changes"}
          </Button>
        </SidePanel.Footer>
      </SidePanel.Content>
    </SidePanel>
  );
}

export default FloorRoomSidePanel;