import { Users, DoorOpen, Clock, IndianRupee } from "lucide-react";
import type { FloorUi } from "../../types/floor.ui.types";

interface RoomStatsCardsProps {
  selectedFloor: FloorUi;
}

export default function RoomStatsCards({ selectedFloor }: RoomStatsCardsProps) {
  const partialRoomsCount = selectedFloor.rooms.filter(
    (r) => r.occupiedCount > 0 && r.occupiedCount < r.capacity,
  ).length;
  const vacantCount = selectedFloor.totalCapacity - selectedFloor.occupiedCount;
  const revenue = selectedFloor.rooms.reduce(
    (sum, r) => sum + (r.occupiedCount > 0 ? r.rentPerSeat : 0),
    0,
  );

  const stats = [
    {
      key: "occupied",
      label: "Occupied",
      value: selectedFloor.occupiedCount,
      icon: Users,
      iconBg: "bg-orange-100 dark:bg-orange-900/30",
      iconColor: "text-orange-700 dark:text-orange-300",
    },
    {
      key: "vacant",
      label: "Vacant",
      value: vacantCount,
      icon: DoorOpen,
      iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
      iconColor: "text-emerald-700 dark:text-emerald-300",
    },
    {
      key: "partial",
      label: "Partial",
      value: partialRoomsCount,
      icon: Clock,
      iconBg: "bg-amber-100 dark:bg-amber-900/30",
      iconColor: "text-amber-700 dark:text-amber-300",
    },
    {
      key: "revenue",
      label: "Revenue",
      value: `₹${(revenue / 1000).toFixed(1)}k`,
      icon: IndianRupee,
      iconBg: "bg-violet-100 dark:bg-violet-900/30",
      iconColor: "text-violet-700 dark:text-violet-300",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.key}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5 min-w-0"
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${stat.iconBg}`}
            >
              <Icon className={`h-4 w-4 ${stat.iconColor}`} />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold text-foreground leading-none truncate">
                {stat.value}
              </p>
              <p className="text-[10px] font-medium text-muted-foreground mt-1">
                {stat.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
