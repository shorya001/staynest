import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '@/components/ui/input';

const buildingSchema = z.object({
  name: z.string().min(3, "Building name must be at least 3 characters"),
  code: z.string().min(2, "Building code must be at least 2 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().regex(/^\d{6}$/, "Pincode must be exactly 6 digits"),
});

type BuildingFormValues = z.infer<typeof buildingSchema>;

interface BuildingFormProps {
  building?: {
    name?: string;
    code?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  } | null;
  disabled: boolean; 
  onSubmit: (data: BuildingFormValues) => void;
}

function BuildingForm({ building, onSubmit, disabled }: BuildingFormProps) {
  
  const { register, handleSubmit, formState: { errors } } = useForm<BuildingFormValues>({
    resolver: zodResolver(buildingSchema),
    defaultValues: {
      name: building?.name || "",
      code: building?.code || "",
      address: building?.address || "",
      city: building?.city || "",
      state: building?.state || "",
      pincode: building?.pincode || "",
    }
  });

  return (
    <form 
      id="building-sheet-form" 
      onSubmit={handleSubmit(onSubmit)} 
      className="space-y-4 py-2"
    >
      {/* 1. Building Name */}
      <div className="space-y-1">
        <label htmlFor="name" className="text-sm font-medium text-muted-foreground">
          Building Name
        </label>
        <Input
          disabled={disabled} 
          type="text" 
          id="name" 
          placeholder="e.g. Skyline PG"
          {...register("name")} 
        />
        {errors.name && (
          <p className="text-xs font-medium text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* 2. Building Code */}
      <div className="space-y-1">
        <label htmlFor="code" className="text-sm font-medium text-muted-foreground">
          Building Code
        </label>
        <Input
          disabled={disabled} 
          type="text" 
          id="code" 
          placeholder="e.g. SK-01"
          {...register("code")} 
        />
        {errors.code && (
          <p className="text-xs font-medium text-destructive">{errors.code.message}</p>
        )}
      </div>

      {/* 3. Address */}
      <div className="space-y-1">
        <label htmlFor="address" className="text-sm font-medium text-muted-foreground">
          Address
        </label>
        <Input
          disabled={disabled} 
          type="text" 
          id="address" 
          placeholder="e.g. Near Metro Station, Block C"
          {...register("address")} 
        />
        {errors.address && (
          <p className="text-xs font-medium text-destructive">{errors.address.message}</p>
        )}
      </div>

      {/* 4. Row: City & State (Two Columns Grid Layout) */}
      <div className="grid grid-cols-2 gap-4">
        {/* City Field */}
        <div className="space-y-1">
          <label htmlFor="city" className="text-sm font-medium text-muted-foreground">
            City
          </label>
          <Input
            disabled={disabled} 
            type="text" 
            id="city" 
            placeholder="e.g. Delhi"
            {...register("city")} 
          />
          {errors.city && (
            <p className="text-xs font-medium text-destructive">{errors.city.message}</p>
          )}
        </div>

        {/* State Field */}
        <div className="space-y-1">
          <label htmlFor="state" className="text-sm font-medium text-muted-foreground">
            State
          </label>
          <Input
            disabled={disabled} 
            type="text" 
            id="state" 
            placeholder="e.g. Delhi"
            {...register("state")} 
          />
          {errors.state && (
            <p className="text-xs font-medium text-destructive">{errors.state.message}</p>
          )}
        </div>
      </div>

      {/* 5. Pincode */}
      <div className="space-y-1">
        <label htmlFor="pincode" className="text-sm font-medium text-muted-foreground">
          Pincode
        </label>
        <Input
          disabled={disabled} 
          type="text" 
          id="pincode" 
          placeholder="e.g. 110092"
          {...register("pincode")} 
        />
        {errors.pincode && (
          <p className="text-xs font-medium text-destructive">{errors.pincode.message}</p>
        )}
      </div>

    </form>
  );
}

export default BuildingForm;