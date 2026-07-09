import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";
import MobileSidebar from "./MobileSidebar";
import useIsMobile from "@/hooks/useIsMobile";

function AppLayout() {
  const isMobile = useIsMobile();
  const location = useLocation();

  // Desktop sidebar collapse
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Mobile sheet state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile sidebar whenever route changes
  useEffect(() => {
    if (isMobile) {
      setIsMobileMenuOpen(false);
    }
  }, [location.pathname, isMobile]);

  const handleMenuClick = () => {
    if (isMobile) {
      setIsMobileMenuOpen(true);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <aside
          className={`h-full shrink-0 transition-all duration-300 ${
            isCollapsed ? "w-16" : "w-64"
          }`}
        >
          <Sidebar isCollapsed={isCollapsed} />
        </aside>
      )}

      {/* Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="h-16 shrink-0">
          <Header onMenuClick={handleMenuClick} />
        </header>

        <main className="flex-1 overflow-y-auto bg-background">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar */}
      {isMobile && (
        <MobileSidebar
          open={isMobileMenuOpen}
          onOpenChange={setIsMobileMenuOpen}
        />
      )}
    </div>
  );
}

export default AppLayout;
