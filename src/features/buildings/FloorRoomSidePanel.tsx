import type { SidePanelEntity, SidePanelFloor, SidePanelMode, SidePanelRoom } from "./floorRoomPanel.ui.types.ts";

export interface FloorRoomSidePanelProps {
    entity: SidePanelEntity | null;
    mode: SidePanelMode | null;
    data: SidePanelFloor | SidePanelRoom | null;
    onClose: () => void;
    onModeChange: (newMode: SidePanelMode) => void;
}

function FloorRoomSidePanel({entity,mode,data,onClose,onModeChange}:FloorRoomSidePanelProps) {
  return (
    <div>{JSON.stringify(data)}</div>
  )
}

export default FloorRoomSidePanel