import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "solid";
  color?: "violet" | "blue" | "emerald" | "amber" | "gray";
  className?: string;
}

const colorMap = {
  violet: {
    default: "bg-violet-50 text-violet-700 border-violet-200",
    solid: "bg-violet-600 text-white border-transparent",
    outline: "border-violet-300 text-violet-700 bg-transparent",
  },
  blue: {
    default: "bg-blue-50 text-blue-700 border-blue-200",
    solid: "bg-blue-600 text-white border-transparent",
    outline: "border-blue-300 text-blue-700 bg-transparent",
  },
  emerald: {
    default: "bg-emerald-50 text-emerald-700 border-emerald-200",
    solid: "bg-emerald-600 text-white border-transparent",
    outline: "border-emerald-300 text-emerald-700 bg-transparent",
  },
  amber: {
    default: "bg-amber-50 text-amber-700 border-amber-200",
    solid: "bg-amber-600 text-white border-transparent",
    outline: "border-amber-300 text-amber-700 bg-transparent",
  },
  gray: {
    default: "bg-gray-100 text-gray-600 border-gray-200",
    solid: "bg-gray-700 text-white border-transparent",
    outline: "border-gray-300 text-gray-600 bg-transparent",
  },
};

export function Badge({
  children,
  variant = "default",
  color = "gray",
  className,
}: BadgeProps) {
  const colors = colorMap[color];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        colors[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
