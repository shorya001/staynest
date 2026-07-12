import { useBuildingUI } from "../../BuildingUiContext";
import type { BuildingSummaryUi } from "../../types/building.ui.types";
import BuildingCardGrid from "./BuildingCardGrid";
import BuildingTable from "./BuildingTable";


interface BuildingViewProps {
    buildings: BuildingSummaryUi[];
  }

function BuildingView({buildings}:BuildingViewProps) {
    const { layout } = useBuildingUI();
    if (layout === "card") {
        return <BuildingCardGrid buildings={buildings} />;
    }

    return <BuildingTable buildings={buildings} />;

}

export default BuildingView