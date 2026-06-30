import { Button } from "@/components/ui/button";
import SidePanel from "../../components/shared/SidePanel";
import BuildingForm from "./BuildingForm";
import useEditBuilding from "./useEditBuilding";
import { useBuildingUI } from "./BuildingUiContext";
import useCreateBuilding from "./useCreateBuilding";

function BuildingPanel() {
  const {
    isOpen,
    isEdit,
    setIsEdit,
    selectedBuilding: building,
    closePanel,
  } = useBuildingUI();

  // 1. Hook operations with explicit destructuring aliases
  const { isPending: isEditing, editBuilding } = useEditBuilding();
  const { isPending: isCreating, createBuilding } = useCreateBuilding();

  // 2. Clear flags for structural mode evaluations
  const isCreateMode = !building;
  const isSubmitting = isEditing || isCreating;
  
  // Form input field elements will only unlock if we are explicitly editing/creating 
  // AND there is no background server processing execution ongoing
  const isFormDisabled = !isEdit || isSubmitting;

  function onFormSubmit(data: any) {
    console.log("Form Data Submitted:", data);
    if (isCreateMode) {
      createBuilding(data, {
        onSuccess: () => {
          closePanel();
        }
      });
    } else {
      editBuilding(
        { id: building?.id, ...data },
        {
          onSuccess: () => {
            setIsEdit(false); // Back to read-only summary display mode
          }
        }
      );
    }
  }

  return (
    <SidePanel open={isOpen} onOpenChange={closePanel}>
      <SidePanel.Content>
        
        {/* HEADER BRANDING CONTROL LAYER */}
        <SidePanel.Header>
          <SidePanel.Title>
            {isCreateMode
              ? "Add New Building"
              : isEdit
                ? "Edit Building Details"
                : "Building Summary"}
          </SidePanel.Title>
          <SidePanel.Description>
            {isCreateMode
              ? "Fill metadata to register a property"
              : "Manage your floors and operational units"}
          </SidePanel.Description>
        </SidePanel.Header>

        {/* CORE DYNAMIC CENTRAL PANEL BODY FORM CONTAINER */}
        <SidePanel.Body>
          <BuildingForm
            building={building}
            onSubmit={onFormSubmit}
            disabled={isFormDisabled}
          />
        </SidePanel.Body>

        {/* FLEX FOOTER ACTIONS INTERFACE ACTIONS */}
        <SidePanel.Footer className="flex flex-row gap-2 border-t pt-4 w-full">
          
          {/* CASE A: Static Read-Only Summary State View */}
          {!isCreateMode && !isEdit && (
            <>
              <Button
                type="button"
                variant="outline"
                className="w-1/2 h-10 sm:h-9 text-xs font-semibold"
                onClick={closePanel}
              >
                Close
              </Button>
              <Button
                type="button"
                className="w-1/2 h-10 sm:h-9 text-xs font-semibold bg-orange-600 hover:bg-orange-700 text-white"
                onClick={() => setIsEdit(true)}
              >
                Edit Details
              </Button>
            </>
          )}

          {/* CASE B: Dynamic Creation Form or Core Update States View */}
          {(isCreateMode || isEdit) && (
            <>
              <Button
                type="button"
                variant="outline"
                className="w-1/2 h-10 sm:h-9 text-xs font-semibold"
                disabled={isSubmitting}
                 onClick={isCreateMode ? closePanel : () => setIsEdit(false)}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                form="building-sheet-form" 
                disabled={isSubmitting}
                className="w-1/2 h-10 sm:h-9 text-xs font-semibold bg-orange-600 hover:bg-orange-700 text-white"
              >
                {isSubmitting
                  ? "Saving..."
                  : isCreateMode
                    ? "Create Building"
                    : "Save Changes"}
              </Button>
            </>
          )}
        </SidePanel.Footer>

      </SidePanel.Content>
    </SidePanel>
  );
}

export default BuildingPanel;