import { LayoutDashboard, Building2, Settings, Users, DoorOpen, IndianRupee, FileText } from "lucide-react";

export const ALL_NAV_ITEMS = [
  { label: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/" },
  { label: "Building", icon: <Building2 size={20} />, path: "/buildings" },
  { label: "Settings", icon: <Settings size={20} />, path: "/settings" },
  { label: "Tenants", icon: <Users size={20} />, path: "/tenants" },
  { label: "Rooms", icon: <DoorOpen size={20} />, path: "/rooms" },
  { label: "Payments", icon: <IndianRupee size={20} />, path: "/payments" },
  { label: "Invoices", icon: <FileText size={20} />, path: "/invoices" },
];

export const MOBILE_BOTTOM_TABS = [
  { label: "Home", icon: <LayoutDashboard size={25} />, path: "/" },
  { label: "Building", icon: <Building2 size={25} />, path: "/buildings" },
  { label: "Payments", icon: <IndianRupee size={25} />, path: "/payments" },
];