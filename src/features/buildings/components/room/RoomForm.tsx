import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import FormInput from "@/components/shared/FormInput";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SidePanelRoom } from "../../floorRoomPanel.ui.types";
import { ROOM_TYPE_LABELS, ROOM_TYPES } from "../../constants/room.constants";

const roomSchema = z.object({
  roomNumber: z
    .string()
    .min(1, { message: "Room number is required" })
    .max(20, { message: "Room number is too long" }),

  roomType: z.enum(ROOM_TYPES, { message: "Please select a room type" }),

  capacity: z.coerce
    .number({ message: "Capacity must be a valid number" })
    .min(1, { message: "Capacity must be at least 1" })
    .max(20, { message: "Capacity cannot exceed 20" }),

  rentPerSeat: z.coerce
    .number({ message: "Rent must be a valid number" })
    .min(0, { message: "Rent cannot be negative" }),

  status: z.enum(["active", "inactive"], {
    message: "Please select a status",
  }),
});

type RoomFormInput = z.input<typeof roomSchema>;
type RoomFormValues = z.output<typeof roomSchema>;

// single source of truth: room type -> fixed capacity ("custom" has no fixed value)
const CAPACITY_BY_ROOM_TYPE: Record<
  Exclude<RoomFormValues["roomType"], "custom">,
  number
> = {
  single: 1,
  double: 2,
  triple: 3,
  four: 4,
};

interface RoomFormProps {
  room: SidePanelRoom | null;
  isDisabled: boolean;
  onSubmit: (data: RoomFormValues) => void;
}

export default function RoomForm({
  room,
  isDisabled,
  onSubmit,
}: RoomFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RoomFormInput, any, RoomFormValues>({
    resolver: zodResolver(roomSchema),
    defaultValues: {
      roomNumber: room?.roomNumber || "",
      roomType: room?.roomType || "single",
      capacity: room?.capacity ?? CAPACITY_BY_ROOM_TYPE.single,
      rentPerSeat: room?.rentPerSeat ?? 0,
      status: room?.status || "active",
    },
  });

  const roomType = watch("roomType");
  const isCustomType = roomType === "custom";

  useEffect(() => {
    const fixedCapacity = CAPACITY_BY_ROOM_TYPE[roomType];
    if (fixedCapacity !== undefined) {
      setValue("capacity", fixedCapacity, { shouldValidate: true });
    }
  }, [roomType, setValue]);

  return (
    <form
      id="layout-panel-form"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 py-2"
    >
      <FormInput
        name="roomNumber"
        register={register}
        disabled={isDisabled}
        label="Room Number"
        placeholder="e.g., 101"
        error={errors.roomNumber?.message}
      />

      <div className="space-y-1">
        <label className="text-sm font-medium text-muted-foreground">
          Room Type
        </label>
        <Select
          value={roomType}
          disabled={isDisabled}
          onValueChange={(val) =>
            setValue("roomType", val as RoomFormValues["roomType"])
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select room type" />
          </SelectTrigger>
          <SelectContent>
            {ROOM_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {ROOM_TYPE_LABELS[type]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.roomType && (
          <p className="text-xs font-medium text-destructive">
            {errors.roomType.message}
          </p>
        )}
      </div>

      {isCustomType && (
        <FormInput
          name="capacity"
          type="number"
          register={register}
          disabled={isDisabled}
          label="Capacity"
          placeholder="e.g., 6"
          error={errors.capacity?.message}
        />
      )}

      <FormInput
        name="rentPerSeat"
        type="number"
        register={register}
        disabled={isDisabled}
        label="Rent per Seat (₹)"
        placeholder="e.g., 7000"
        error={errors.rentPerSeat?.message}
      />
    </form>
  );
}

export type { RoomFormValues };
