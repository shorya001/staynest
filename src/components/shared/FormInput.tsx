import React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";

interface FormInputProps extends React.ComponentProps<typeof Input> {
  label?: string;
  name: string;      
  register: any;   
  error?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>>; 
  containerClassName?: string;
}

export default function FormInput({
  label,
  name,
  register,
  error,
  containerClassName,
  disabled,
  type = "text",
  id,
  ...props
}: FormInputProps) {
  const inputId = id || name;

  const errorMessage = error && typeof error === 'object' && 'message' in error 
    ? (error.message as string) 
    : (error as string);

  return (
    <div className={cn("space-y-1", containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-muted-foreground">
          {label}
        </label>
      )}

      <Input
        id={inputId}
        type={type}
        disabled={disabled}
        {...register(name)} 
        {...props}          
      />

      {errorMessage && (
        <p className="text-xs font-medium text-destructive">
          {errorMessage}
        </p>
      )}
    </div>
  );
}