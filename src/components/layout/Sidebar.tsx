import { Link, useLocation } from "react-router-dom";
import { ALL_NAV_ITEMS } from "../../config/navConfig.jsx";
import { useDarkMode } from "@/context/DarkModeContext.js";

export default function Sidebar() {
  const location = useLocation();
  const { darkMode } = useDarkMode();

  return (
    <aside className="h-full w-64 flex flex-col bg-sidebar text-sidebar-foreground border-r border-border">

      <div className="h-16 flex items-center px-5 border-b border-border shrink-0">
        <div className="flex items-center gap-3 w-full">
          <img 
            src={darkMode ? "/StayNestLogo-dark.png" : "/StayNestLogo-light.png"} 
            alt="Stay Nest Logo" 
            className="h-11 w-auto object-contain shrink-0"
          />
          <span className="text-xl font-bold tracking-tight text-foreground">
            StayNest
          </span>
        </div>
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto custom-scrollbar">
        {ALL_NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3
                px-4 py-2.5 rounded-lg
                text-sm font-medium
                transition-all duration-150 group
                ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }
              `}
            >
              <span className="flex items-center justify-center shrink-0">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}