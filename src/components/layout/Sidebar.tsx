import { Link, useLocation } from "react-router-dom";
import { ALL_NAV_ITEMS } from "../../config/navConfig.jsx";
import { useDarkMode } from "@/context/DarkModeContext.js";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEffect } from "react";

interface SidebarProps {
  isCollapsed: boolean;
}

export default function Sidebar({ isCollapsed }: SidebarProps) {
  const location = useLocation();
  const { darkMode } = useDarkMode();

  useEffect(() => {
    console.log("Sidebar mounted");
  });

  return (
    <TooltipProvider delayDuration={50}>
      <aside className="h-full w-full flex flex-col bg-sidebar text-sidebar-foreground border-r border-border transition-all duration-300">
        
        <div className={`h-16 flex items-center border-b border-border shrink-0 transition-all duration-300 ${
          isCollapsed ? "justify-center px-0" : "px-5"
        }`}>
          <div className={`flex items-center gap-3 w-full ${isCollapsed ? "justify-center" : ""}`}>
            <img 
              src={darkMode ? "/StayNestLogo-dark.png" : "/StayNestLogo-light.png"} 
              alt="Stay Nest Logo" 
              className="h-10 w-auto object-contain shrink-0"
            />
            {!isCollapsed && (
              <span className="text-xl font-bold tracking-tight text-foreground animate-in fade-in duration-200">
                StayNest
              </span>
            )}
          </div>
        </div>

        <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto custom-scrollbar">
          {ALL_NAV_ITEMS.map((item) => {
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);

            const linkContent = (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  relative flex items-center rounded-lg w-full
                  text-sm font-medium transition-all duration-150 group
                  ${isCollapsed ? "justify-center p-2.5" : "px-4 py-2.5 gap-3"}
                  ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }
                `}
              >
                <span className="flex items-center justify-center shrink-0 h-5 w-5">
                  {item.icon}
                </span>

                {!isCollapsed && (
                  <span className="animate-in fade-in duration-200 truncate">
                    {item.label}
                  </span>
                )}
              </Link>
            );

            if (isCollapsed) {
              return (
                <Tooltip key={item.path}>
                  <TooltipTrigger asChild>
                    {linkContent}
                  </TooltipTrigger>
                  <TooltipContent 
                    side="right" 
                    sideOffset={12}
                    className="px-3 py-1.5 bg-neutral-900 text-neutral-50 dark:bg-neutral-50 dark:text-neutral-900 font-medium text-xs rounded-md shadow-md border-0 z-50 animate-in fade-in zoom-in-95 duration-100"
                  >
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return linkContent;
          })}
        </nav>
      </aside>
    </TooltipProvider>
  );
}