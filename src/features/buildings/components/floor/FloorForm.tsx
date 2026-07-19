import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import FormInput from '@/components/shared/FormInput';
import type { SidePanelFloor } from '../../floorRoomPanel.ui.types.ts';

const floorSchema = z.object({
  floorName: z
    .string()
    .min(1, { message: 'Floor name is required' })
    .max(50, { message: 'Name is too long' }),
  floorNumber: z
    .coerce.number({ message: 'Floor number must be a valid digit' })
    .min(-5, { message: 'Basement depth cannot exceed level -5' })
    .max(150, { message: 'Floor height cannot exceed level 150' }),
});

// Input = before coercion (what the form fields hold), Output = after (what onSubmit receives)
type FloorFormInput = z.input<typeof floorSchema>;
type FloorFormValues = z.output<typeof floorSchema>;

interface FloorFormProps {
  floor: SidePanelFloor | null;
  isDisabled: boolean;
  onSubmit: (data: FloorFormValues) => void;
}

export default function FloorForm({ floor, isDisabled, onSubmit }: FloorFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<
    FloorFormInput,
    any,
    FloorFormValues
  >({
    resolver: zodResolver(floorSchema), // ✅ no cast needed
    defaultValues: {
      floorName: floor?.floorName || '',
      floorNumber: floor?.floorNumber ?? 0,
    },
  });

  return (
    <form id="layout-panel-form" onSubmit={handleSubmit(onSubmit)} className='space-y-5 py-2'>
      <FormInput
        name='floorName'
        register={register}
        disabled={isDisabled}
        label='Floor Name'
        placeholder='e.g., Ground Floor'
        error={errors.floorName?.message}
      />
      <FormInput
        name='floorNumber'
        type='number'
        register={register}
        disabled={isDisabled}
        label='Floor Number'
        placeholder='e.g., 0'
        error={errors.floorNumber?.message}
      />
    </form>
  );
}