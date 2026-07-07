import React from "react";

interface ButtonIconProps {
  icon: React.ReactNode;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string; 
  title?: string;   
}

export default function ButtonIcon({ icon, onClick, className = "", title }: ButtonIconProps) {
  return (
    <button
      title={title}
      className={`text-sm font-medium cursor-pointer text-muted-foreground hover:text-primary hover:scale-110 active:scale-95 transition-all duration-150 p-1.5 rounded-md hover:bg-accent/50 ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        onClick(e);
      }}
    >
      {icon}
    </button>
  );
}