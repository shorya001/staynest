import { HiHome, HiOutlineOfficeBuilding, HiCog, HiCurrencyRupee } from "react-icons/hi";

// 1. ALL ITEMS (Used by the Sidebar Component)
export const ALL_NAV_ITEMS = [
  { label: "Dashboard", icon: <HiHome size={20} />, path: "/" },
  { label: "Building", icon: <HiOutlineOfficeBuilding size={20} />, path: "/building" },
  { label: "Settings", icon: <HiCog size={20} />, path: "/settings" },
  { label: "Tenants", icon: <HiHome size={20} />, path: "/tenants" },
  { label: "Rooms", icon: <HiHome size={20} />, path: "/rooms" },
  { label: "Payments", icon: <HiCurrencyRupee size={20} />, path: "/payments" },
  { label: "Invoices", icon: <HiHome size={20} />, path: "/invoices" },
  // ... rest of your 15 items
];

// 2. QUICK LINKS ONLY (Used by the BottomNav Component)
export const MOBILE_BOTTOM_TABS = [
  { label: "Home", icon: <HiHome size={25} />, path: "/" },
  { label: "Building", icon: <HiOutlineOfficeBuilding size={25} />, path: "/building" },
  { label: "Payments", icon: <HiCurrencyRupee size={25} />, path: "/payments" },
];