import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { MoreVertical, Eye, Pencil, Trash2 } from "lucide-react";

function ActionMenu({ onAction }) {
  const actions = [
    {
      key: "view",
      label: "View",
      icon: Eye,
    },
    {
      key: "edit",
      label: "Edit",
      icon: Pencil,
    },
    {
      key: "delete",
      label: "Delete",
      icon: Trash2,
      danger: true,
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="rounded-md p-2 hover:bg-muted">
          <MoreVertical className="h-5 w-5" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <DropdownMenuItem
              key={action.key}
              onClick={() => onAction(action.key)}
              className={`flex items-center gap-2 text-sm cursor-pointer ${
                action.danger ? "text-red-500 focus:text-red-500" : ""
              }`}
            >
              <Icon className="h-4 w-4 opacity-80" />
              <span>{action.label}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default ActionMenu;