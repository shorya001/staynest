import { useBuildingUI } from "../../BuildingUiContext";
import BuildingCardGrid from "./BuildingCardGrid";
import BuildingTable from "./BuildingTable";

function BuildingView({buildings}) {
    const { layout } = useBuildingUI();
    if (layout === "card") {
        return <BuildingCardGrid buildings={buildings} />;
    }

    return <BuildingTable buildings={buildings} />;

}

export default BuildingView