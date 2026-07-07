import { Loader2 } from "lucide-react"; // Shadcn projects mein lucide-react default hota hai

interface AppSpinnerProps {
  message?: string;
}

export function AppSpinner({ message = "Fetching data..." }: AppSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-[calc(100vh-120px)] gap-3 bg-gray-50/30 rounded-2xl animate-fade-in">
      <Loader2 className="w-10 h-10 text-orange-500 animate-spin stroke-[2.5]" />
      
      <p className="text-sm font-medium text-gray-500 tracking-wide animate-pulse">
        {message}
      </p>
    </div>
  );
}

export default AppSpinner;