import React, { createContext, useContext, useMemo, useState } from "react";
import type { BuildingSummaryUi } from "./types/building.ui.types";

type LayoutType = "card" | "list";

interface BuildingUIContextType {
  isOpen: boolean;
  isEdit: boolean;
  selectedBuilding: BuildingSummaryUi | null;
  layout: LayoutType;
  
  // 🟢 Delete States
  isDeleteOpen: boolean;
  targetedBuilding: BuildingSummaryUi | null;
  
  openViewMode: (building: BuildingSummaryUi) => void;
  openEditMode: (building: BuildingSummaryUi) => void;
  openCreateMode: () => void;
  closePanel: () => void;
  setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
  changeLayout: (value: LayoutType) => void;
  
  // 🟢 Delete Handlers
  openDeleteModal: (building: BuildingSummaryUi) => void;
  closeDeleteModal: () => void;
}

const BuildingUIContext = createContext<BuildingUIContextType | undefined>(undefined);

export function BuildingUIProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedBuilding, setSelectedBuilding] = useState<any>(null);
  const [layout, setLayout] = useState<LayoutType>("card");

  // 🟢 Delete Local States Inside Provider
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [targetedBuilding, setTargetedBuilding] = useState<any>(null);

  function openViewMode(building: any) {
    setSelectedBuilding(building);
    setIsEdit(false); 
    setIsOpen(true);
  }

  function openEditMode(building: any) {
    setSelectedBuilding(building);
    setIsEdit(true); 
    setIsOpen(true);
  }

  function openCreateMode() {
    setSelectedBuilding(null); 
    setIsEdit(true);          
    setIsOpen(true);
  }

  function closePanel() {
    setIsOpen(false);
    setSelectedBuilding(null);
  }

  function changeLayout(value: LayoutType) {
    setLayout(value);
  }

  // 🟢 Delete Functions
  function openDeleteModal(building: any) {
    setTargetedBuilding(building);
    setIsDeleteOpen(true);
  }

  function closeDeleteModal() {
    setIsDeleteOpen(false);
    setTargetedBuilding(null);
  }

  const value = useMemo(
    () => ({
      isOpen,
      isEdit,
      selectedBuilding,
      layout,
      isDeleteOpen,
      targetedBuilding,
      openViewMode,
      openEditMode,
      openCreateMode,
      closePanel,
      setIsEdit,
      changeLayout,
      openDeleteModal,
      closeDeleteModal,
    }),
    [
      isOpen,
      isEdit,
      selectedBuilding,
      layout,
      isDeleteOpen,
      targetedBuilding,
    ]
  );

  return (
    <BuildingUIContext.Provider value={value}>
      {children}
    </BuildingUIContext.Provider>
  );
}

export function useBuildingUI() {
  const context = useContext(BuildingUIContext);
  if (context === undefined) {
    throw new Error("useBuildingUI must be used within a BuildingUIProvider");
  }
  return context;
}