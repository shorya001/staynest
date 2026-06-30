import { createContext, type ComponentPropsWithoutRef, useContext } from "react"; 
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group"; 
import { cn } from "@/lib/utils";

const ButtonGroupContext = createContext<{
  variant: "outline" | "default";
} | null>(null);

type ButtonGroupProps = ComponentPropsWithoutRef<typeof ToggleGroup> & {
  children: React.ReactNode;
  variant?: "outline" | "default";
  type?: "single" | "multiple";
};

type ButtonItemProps = ComponentPropsWithoutRef<typeof ToggleGroupItem> & {
  value: string;
  children: React.ReactNode;
};

type ButtonLabelProps = {
  children: React.ReactNode;
  className?:string;
};

type ButtonIconProps = {
  children: React.ReactNode;
  className?: string;
};

export default function ButtonGroup({
  children,
  variant = "outline",
  type = "single",
  ...props
}: ButtonGroupProps) {
  return (
    <ButtonGroupContext.Provider value={{ variant }}>
      <ToggleGroup variant={variant} type={type as any} spacing = {1} {...props}>
        {children}
      </ToggleGroup>
    </ButtonGroupContext.Provider>
  );
}

function ButtonGroupItem({ value, children, className, ...props }: ButtonItemProps) {
  const context = useContext(ButtonGroupContext);
  
  if (!context) {
    throw new Error("ButtonGroupItem out of context!");
  }

  return (
    <ToggleGroupItem
      value={value}
      className={cn(
        "cursor-pointer gap-1 flex items-center justify-center transition-all duration-200",
        "data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupItem>
  );
}

function ButtonLabel({ children,className }: ButtonLabelProps) {
  return <span className={cn("text-sm font-medium tracking-wide",className)}>{children}</span>;
}

export function ButtonIcon({ children, className }: ButtonIconProps) {
  return (
    <div
      className={cn(
        "h-4 w-4 shrink-0 flex items-center justify-center",
        className,
      )}
    >
      {children}
    </div>
  );
}

ButtonGroup.Item = ButtonGroupItem;
ButtonGroup.ButtonLabel = ButtonLabel;
ButtonGroup.ButtonIcon = ButtonIcon;