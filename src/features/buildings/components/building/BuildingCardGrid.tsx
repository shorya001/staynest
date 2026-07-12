import BuildingCard from "./BuildingCard";
import type { BuildingSummaryUi } from "../../types/building.ui.types";

interface BuildingCardGridProps {
  buildings: BuildingSummaryUi[];
}

function BuildingCardGrid({ buildings}:BuildingCardGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {buildings.map((building) => (
        <BuildingCard key={building.id}  building={building} />
      ))}
    </div>
  );
}


export default BuildingCardGrid;
