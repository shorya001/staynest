import { useState } from "react";
import { LayoutGrid, List, Plus } from "lucide-react";
import useBuildings from "../hooks/useBuildings";
import BuildingPanel from "../components/building/BuildingPanel";
import BuildingFilters from "../components/building/BuildingFilters";
import ConfirmModal from "@/components/shared/ConfirmModal";
import { Button } from "@/components/ui/button";
import { BuildingUIProvider, useBuildingUI } from "../BuildingUiContext";
import useDeleteBuilding from "../hooks/useDeleteBuilding";
import BuildingView from "../components/building/BuildingView";

const layoutOptions = [
  { value: "card", icon: LayoutGrid },
  { value: "list", icon: List },
];

function BuildingsDetailsScreen() {
  const { data: buildings, isPending } = useBuildings();

  // 🟢 Everything comes from Context now
  const {
    layout,
    changeLayout,
    openCreateMode,
    isDeleteOpen,
    targetedBuilding,
    closeDeleteModal,
  } = useBuildingUI();

  const [searchValue, setSearchValue] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");

  const { deleteBuilding, isDeleting } = useDeleteBuilding();

  if (isPending) {
    return (
      <div className="p-4 text-center text-sm text-muted-foreground animate-pulse">
        Loading buildings...
      </div>
    );
  }

  let processedBuildings = buildings?.filter((building) => {
    const matchesSearch = (building.name || "")
      .toLowerCase()
      .includes(searchValue.toLowerCase());
    const matchesCity =
      cityFilter === "all" ? true : building.city === cityFilter;
    return matchesSearch && matchesCity;
  });

  if (processedBuildings && sortBy) {
    processedBuildings = [...processedBuildings].sort((a, b) => {
      if (sortBy === "name-asc")
        return (a.name || "").localeCompare(b.name || "");
      if (sortBy === "name-desc")
        return (b.name || "").localeCompare(a.name || "");
      if (sortBy === "rooms-desc")
        return (b.room_count || 0) - (a.room_count || 0);
      if (sortBy === "floors-desc")
        return (b.floor_count || 0) - (a.floor_count || 0);
      return 0;
    });
  }

  const executeDeleteAPI = () => {
    if (!targetedBuilding) return;

    deleteBuilding(targetedBuilding.id, {
      onSuccess: () => {
        closeDeleteModal();
      },
    });
  };

  return (
    <div className="w-full space-y-6 p-4">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Buildings
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage and monitor your properties
          </p>
        </div>
        <Button
          onClick={openCreateMode}
          variant="default" 
          size="lg" 
          className="font-semibold shadow-sm">
          <Plus /> 
          <span className="hidden sm:inline">Add Building</span>
        </Button>
      </div>

      <BuildingFilters
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        cityFilter={cityFilter}
        onCityFilterChange={setCityFilter}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        layout={layout}
        onLayoutChange={changeLayout}
        layoutOptions={layoutOptions}
      />

      <div className="pt-2">
        <BuildingView buildings={processedBuildings} />
      </div>

      <BuildingPanel />

      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={closeDeleteModal}
        onConfirm={executeDeleteAPI}
        isLoading={isDeleting}
        variant="destructive"
        title="Remove Property?"
        confirmText="Yes, Remove Building"
        loadingText="Removing..."
        description={
          <>
            Are you absolutely sure you want to remove{" "}
            <strong className="text-foreground font-bold">
              "{targetedBuilding?.name}"
            </strong>
            ? This process cannot be undone.
          </>
        }
      />
    </div>
  );
}

export default function BuildingsDetails() {
  return (
    <BuildingUIProvider>
      <BuildingsDetailsScreen />
    </BuildingUIProvider>
  );
}
