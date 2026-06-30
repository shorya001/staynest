import Header from "./Header";
import BottomNav from "./BottomNav";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function AppLayout() {
  return (
    // Fixed: added overflow-hidden to contain layout scroll scopes perfectly
    <div className="h-screen w-screen flex flex-col md:flex-row bg-background text-foreground overflow-hidden">
      {/* SIDEBAR (desktop only) */}
      {/* Fixed: removed double-border nesting, matching size directly to child */}
      <div className="hidden md:block md:w-64 h-full shrink-0">
        <Sidebar />
      </div>

      {/* MAIN AREA */}
      <div className="flex flex-1 flex-col h-full min-w-0">
        {/* HEADER */}
        {/* Fixed: changed h-14 to h-16 to perfectly snap alongside the Sidebar logo border line */}
        <header className="h-16 border-b border-border bg-card shrink-0">
          <Header />
        </header>

        {/* PAGE CONTENT */}

        <main className="flex-1 overflow-y-auto bg-background">
          <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
        
        {/* BOTTOM NAV (mobile only) */}
        <div className="md:hidden h-16 border-t border-border bg-card shrink-0">
          <BottomNav onMenuClick={() => {}} />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
