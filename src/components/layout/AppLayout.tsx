import { useState } from "react";
import Header from "./Header";
import BottomNav from "./BottomNav";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function AppLayout() {
  // 🟢 State to collapse sidebar on Desktop
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col md:flex-row text-foreground overflow-hidden bg-background">
      <div
        className={`hidden md:block h-full shrink-0 transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-64"
        }`}
      >
        <Sidebar isCollapsed={isCollapsed} />
      </div>

      <div className="flex flex-1 flex-col h-full min-w-0">
        <header className="h-16 shrink-0">
          <Header onToggleSidebar={() => setIsCollapsed(!isCollapsed)} />
        </header>

        <main className="flex-1 overflow-y-auto bg-background">
          <Outlet />
        </main>
    
        <div className="md:hidden h-16 border-t border-border bg-card shrink-0">
          <BottomNav onMenuClick={() => {}} />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
