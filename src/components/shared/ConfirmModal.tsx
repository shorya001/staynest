import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog";
  
  interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    description: string | React.ReactNode;
    isLoading: boolean; // 🟢 CHANGED: 'isDeleting' se 'isLoading' kiya generic ke liye
    cancelText?: string; // 🟢 ADDED: Custom cancel text option
    confirmText?: string; // 🟢 ADDED: Custom confirm text option
    loadingText?: string; // 🟢 ADDED: Custom loading state text option
    variant?: "destructive" | "default"; // 🟢 ADDED: Custom style toggle
  }
  
  export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title = "Are you absolutely sure?",
    description,
    isLoading,
    cancelText = "Cancel",
    confirmText = "Confirm",
    loadingText = "Processing...",
    variant = "default",
  }: ConfirmModalProps) {
    
    // Dynamic color configuration based on action severity
    const actionButtonStyles = variant === "destructive"
      ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
      : "bg-primary text-primary-foreground hover:bg-primary/90";
  
    return (
      <AlertDialog open={isOpen} onOpenChange={onClose}>
        <AlertDialogContent className="bg-card text-foreground max-w-[95vw] sm:max-w-md rounded-lg">
          <AlertDialogHeader>
            <AlertDialogTitle className={`font-bold text-lg ${variant === "destructive" ? "text-destructive" : "text-foreground"}`}>
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground text-sm pt-2">
              {description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <AlertDialogFooter className="gap-2 pt-4 flex-col sm:flex-row">
            <AlertDialogCancel 
              disabled={isLoading} 
              onClick={onClose}
              className="h-10 sm:h-9 text-xs font-semibold"
            >
              {cancelText}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={isLoading}
              onClick={(e) => {
                e.preventDefault(); // API execution resolution safeguard
                onConfirm();
              }}
              className={`h-10 sm:h-9 text-xs font-semibold ${actionButtonStyles}`}
            >
              {isLoading ? loadingText : confirmText}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }