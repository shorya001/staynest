import { ChevronRight, Bell, User, Menu } from "lucide-react";
import { Link, useMatches } from "react-router-dom"; 
import DarkModeToggle from "../shared/DarkModeToggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  onToggleSidebar: () => void;
}

// 🟢 Custom Type Definition for our Router Handle Structure
interface RouteHandle {
  breadcrumb: string | ((data: { buildingName?: string }) => string);
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  // 🟢 Extracting all active matched routes instead of manual URL splitting
  const matches = useMatches();

  // 🟢 Filter out only the routes that explicitly have a breadcrumb handle configuration
  const breadcrumbs = matches.filter(
    (match) => match.handle && (match.handle as RouteHandle).breadcrumb
  );

  return (
    <div className="flex justify-between items-center px-4 md:px-6 h-full w-full bg-card border-b border-border">
      
      {/* LEFT SIDE: Toggle Button + Brand/Breadcrumbs */}
      <div className="flex items-center gap-3">
        
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          className="hidden md:flex h-9 w-9 text-muted-foreground hover:text-foreground shrink-0 rounded-lg items-center justify-center"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="flex flex-col justify-center">
          
          {/* BREADCRUMB PIPELINE */}
          <nav className="flex items-center gap-1 text-sm font-light text-muted-foreground  capitalize">
            {breadcrumbs.map((match, index) => {
              const handle = match.handle as RouteHandle;
              const isLast = index === breadcrumbs.length - 1;

              // 🟢 MAGIC RUNTIME EVALUATION: Check if breadcrumb is a function or static string
              const displayLabel = typeof handle.breadcrumb === "function"
                ? handle.breadcrumb({ buildingName: "Om Residency" }) // Mock name fallback data for now
                : handle.breadcrumb;

              return (
                <div key={match.id} className="flex items-center gap-1">
                  {/* Drop chevron separator from the very first element */}
                  {index > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" />}
                  
                  {isLast ? (
                    <span className="text-foreground font-semibold truncate max-w-[120px]">
                      {displayLabel}
                    </span>
                  ) : (
                    <Link to={match.pathname} className="hover:text-foreground transition-colors truncate max-w-[120px]">
                      {displayLabel}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>

      {/* RIGHT SIDE: Controls Deck */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground relative rounded-full">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-orange-600 ring-2 ring-background" />
        </Button>

        <div className="flex items-center justify-center h-9 w-9 bg-primary/10 hover:bg-primary/15 rounded-full transition-colors">
          <DarkModeToggle />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full bg-muted border border-border flex items-center justify-center p-0">
              <User className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-card text-foreground border border-border mt-1" align="end">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-semibold leading-none">Admin User</p>
                <p className="text-xs leading-none text-muted-foreground">admin@staynest.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem className="text-xs font-medium cursor-pointer focus:bg-accent">
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs font-medium cursor-pointer focus:bg-accent">
              Account Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem className="text-xs font-semibold text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}