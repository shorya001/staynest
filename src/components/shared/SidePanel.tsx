import useIsMobile from "@/hooks/useIsMobile";
import { createContext, useContext } from "react";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "../ui/sheet";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "../ui/drawer";
import { cn } from "@/lib/utils";

type PanelContextType = {
  isMobile: boolean;
};

type PanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
};

type PanelContentProps = React.ComponentProps<typeof SheetContent>;
type PanelHeaderProps = React.ComponentProps<typeof SheetHeader>;
type PanelTitleProps = React.ComponentProps<typeof SheetTitle>;
type PanelDescriptionProps = React.ComponentProps<typeof SheetDescription>;
type PanelFooterProps =React.ComponentProps<typeof SheetFooter>;
type PanelBodyProps =React.ComponentProps<"div">;


const PanelContext = createContext<PanelContextType | undefined>(undefined);

function usePanel() {
  const context = useContext(PanelContext);

  if (!context) {
    throw new Error("Panel components must be used within <Panel />");
  }

  return context;
}

function SidePanel({ open, onOpenChange, children }: PanelProps) {
  const isMobile = useIsMobile();

  return (
    <PanelContext.Provider value={{ isMobile }}>
      {isMobile ? (
        <Drawer open={open} onOpenChange={onOpenChange}>
          {children}
        </Drawer>
      ) : (
        <Sheet open={open} onOpenChange={onOpenChange}>
          {children}
        </Sheet>
      )}
    </PanelContext.Provider>
  );
}


function PanelContent({
  side = "right",
  children,
  ...props
}: PanelContentProps) {
  const { isMobile } = usePanel();

  if (isMobile) {
    return (
      <DrawerContent {...props}>
        {children}
      </DrawerContent>
    );
  }

  return (
    <SheetContent side={side} {...props}>
      {children}
    </SheetContent>
  );
}

function PanelHeader({
  children,
  ...props
}: PanelHeaderProps) {
  const { isMobile } = usePanel();

  if (isMobile) {
    return (
      <DrawerHeader {...props}>
        {children}
      </DrawerHeader>
    );
  }

  return (
    <SheetHeader {...props}>
      {children}
    </SheetHeader>
  );
}



function PanelTitle({
  children,
  ...props
}: PanelTitleProps) {
  const { isMobile } = usePanel();

  if (isMobile) {
    return (
      <DrawerTitle {...props}>
        {children}
      </DrawerTitle>
    );
  }

  return (
    <SheetTitle {...props}>
      {children}
    </SheetTitle>
  );
}



function PanelDescription({
  children,
  ...props
}: PanelDescriptionProps) {
  const { isMobile } = usePanel();

  if (isMobile) {
    return (
      <DrawerDescription {...props}>
        {children}
      </DrawerDescription>
    );
  }

  return (
    <SheetDescription {...props}>
      {children}
    </SheetDescription>
  );
}



function PanelFooter({
  children,
  ...props
}: PanelFooterProps) {
  const { isMobile } = usePanel();

  if (isMobile) {
    return (
      <DrawerFooter {...props}>
        {children}
      </DrawerFooter>
    );
  }

  return (
    <SheetFooter {...props}>
      {children}
    </SheetFooter>
  );
}


function PanelBody({
  className,
  children,
  ...props
}: PanelBodyProps) {
  return (
    <div
      className={cn(
        "flex-1 overflow-y-auto p-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}


SidePanel.Content = PanelContent;
SidePanel.Header = PanelHeader;
SidePanel.Title = PanelTitle;
SidePanel.Description = PanelDescription;
SidePanel.Body = PanelBody;
SidePanel.Footer = PanelFooter;

export default SidePanel;
