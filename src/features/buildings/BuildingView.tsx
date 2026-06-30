import BuildingCardGrid from './BuildingCardGrid';
import BuildingTable from './BuildingTable';
import { useBuildingUI } from './BuildingUiContext';

function BuildingView({buildings}) {
    const { layout } = useBuildingUI();
    if (layout === "card") {
        return <BuildingCardGrid buildings={buildings} />;
    }

    return <BuildingTable buildings={buildings} />;

}

export default BuildingView