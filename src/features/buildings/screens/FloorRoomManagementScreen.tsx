import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppSpinner from "@/components/shared/AppSpinner";
import FloorManagement from "../components/floor/FloorManagement";
import RoomManagement from "../components/room/RoomManagement";
import useBuildingDetails from "../hooks/useBuildingDetails";
import useIsMobile from "@/hooks/useIsMobile";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloorRoomSidePanel from "../FloorRoomSidePanel";
import type { SidePanelEntity, SidePanelMode } from "../floorRoomPanel.ui.types.ts";
import { resolvePanelData } from "../components/utils/panelHelpers.ts";

function FloorRoomManagementScreen() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [panelEntity, setPanelEntity] = useState<SidePanelEntity | null>(null);
  const [panelMode, setPanelMode] = useState<SidePanelMode | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { buildingId, floorId } = useParams<{ buildingId: string; floorId: string }>();
  const { data: buildingData, isPending, error} = useBuildingDetails(buildingId || "");
  

  useEffect(() => {
    if (isMobile) return;

    if (buildingData?.floors && buildingData.floors.length > 0 && !floorId) {
      navigate(`/buildings/${buildingId}/floor/${buildingData.floors[0].id}`, {
        replace: true,
      });
    }
  }, [buildingData, floorId, isMobile, buildingId, navigate]);
  
  const activePanelData = resolvePanelData(
    panelEntity,
    panelMode,
    selectedId,
    buildingData?.floors || [],
    { id: buildingData?.id || "", name: buildingData?.name || "" }
  );

  const selectedFloor =
    buildingData?.floors.find((f) => String(f.id) === String(floorId)) || null;

  if (isPending) return <AppSpinner />;
  if (error || !buildingData) {
    return (
      <div className="p-6 text-center text-destructive">
        Error loading building dataset.
      </div>
    );
  }

  const handleSelectFloor = (floor: any) => {
    navigate(`/buildings/${buildingId}/floor/${floor.id}`);
  };

  const handleCreateFloor = () => {
    setPanelEntity("FLOOR");
    setPanelMode("CREATE");
    setSelectedId(buildingId || null); 
  };

  const handleEditFloor = (id: string) => {
    setPanelEntity("FLOOR");
    setPanelMode("EDIT");
    setSelectedId(id);
  };
  
  const handleClosePanel = () => {
    setPanelEntity(null);
    setPanelMode(null);
    setSelectedId(null);
  };

  const handleCreateRoom = () =>{
      setPanelEntity("ROOM");
      setPanelMode("CREATE");
      setSelectedId(floorId);
  }

  const handleEditRoom = (id:string)=> {
     setPanelEntity("ROOM");
     setPanelMode("EDIT");
     setSelectedId(id);
  }

  const handleDeleteRoom = (id:string)=>{

  }

  return (
    <div className="flex flex-col w-full h-auto bg-background">
     <div className={`flex flex-col gap-1.5 pt-2 px-2 pb-4 border-b border-border shrink-0 ${
        isMobile && floorId ? "hidden" : "block"
      }`}>
        <Button
          variant="link"
          size="sm"
          onClick={() => navigate("/buildings")}
          className="h-auto p-0 text-xs font-semibold text-muted-foreground hover:text-foreground justify-start group gap-1 w-fit"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>All buildings</span>
        </Button>

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-x-3 gap-y-0.5">
          <h1 className="text-xl font-extrabold tracking-tight text-foreground">
            {buildingData.name}
          </h1>
          <p className="text-xs font-medium text-muted-foreground">
            {buildingData.address}
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row w-full h-auto mt-4 gap-4">
        {/* LEFT PANEL: Floor Management */}
        <div
          className={`w-full md:w-[35%] lg:w-[30%] min-w-[320px] h-auto flex flex-col bg-card/30 md:border-r md:border-border ${
            isMobile && floorId ? "hidden" : "block"
          }`}
        >
          <FloorManagement
            floors={buildingData.floors}
            selectedFloor={selectedFloor}
            onSelectFloor={handleSelectFloor}
            onAddFloor={handleCreateFloor} 
            onEditFloor={handleEditFloor} 
          />
        </div>

        {/* RIGHT PANEL: Room Management */}
        <div className={`w-full md:w-[65%] lg:w-[70%] h-auto flex flex-col bg-background ${
          floorId ? "block" : "hidden md:block"
        }`}>
          {isMobile && floorId && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(`/buildings/${buildingId}/floor`)}
              className="w-fit mx-3 mt-3 mb-1 gap-1.5 text-xs font-medium"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to Floors</span>
            </Button>
          )}

          <RoomManagement 
            selectedFloor={selectedFloor} 
            onEditRoom={handleEditRoom}
            onSelectRoom={()=>{}}
            onDeleteRoom={handleDeleteRoom}
            onAddRoom={handleCreateRoom}
          />
        </div>
      </div>
      <FloorRoomSidePanel
        entity={panelEntity}
        mode={panelMode}
        data={activePanelData}
        onClose={handleClosePanel}
      />
    </div>
  );
}

export default FloorRoomManagementScreen;
