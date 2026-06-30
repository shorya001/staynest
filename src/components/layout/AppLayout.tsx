import { useState } from "react";
import Header from "./Header";
import BottomNav from "./BottomNav";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function AppLayout() {
  // 🟢 State to collapse sidebar on Desktop
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col md:flex-row bg-background text-foreground overflow-hidden">
      
      {/* DESKTOP SIDEBAR: Width changes dynamically based on state */}
      <div 
        className={`hidden md:block h-full shrink-0 transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-64"
        }`}
      >
        {/* Pass state to sidebar if you want to hide text/labels inside it */}
        <Sidebar isCollapsed={isCollapsed} />
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="flex flex-1 flex-col h-full min-w-0">
        {/* HEADER: Passing toggle handler down */}
        <header className="h-16 shrink-0">
          <Header onToggleSidebar={() => setIsCollapsed(!isCollapsed)} />
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
        
        {/* BOTTOM NAV (Mobile Only) */}
        <div className="md:hidden h-16 border-t border-border bg-card shrink-0">
          <BottomNav onMenuClick={() => {}} />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;