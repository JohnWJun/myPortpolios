import { cn } from "@/lib/utils";
import { Info, AlertTriangle, CheckCircle, Lightbulb } from "lucide-react";

type CalloutType = "info" | "warning" | "success" | "tip";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const calloutConfig: Record<
  CalloutType,
  {
    icon: React.ElementType;
    containerClass: string;
    iconClass: string;
    titleClass: string;
    bodyClass: string;
  }
> = {
  info: {
    icon: Info,
    containerClass: "border-blue-200 bg-blue-50",
    iconClass: "text-blue-500",
    titleClass: "text-blue-700",
    bodyClass: "text-blue-600",
  },
  warning: {
    icon: AlertTriangle,
    containerClass: "border-amber-200 bg-amber-50",
    iconClass: "text-amber-500",
    titleClass: "text-amber-700",
    bodyClass: "text-amber-600",
  },
  success: {
    icon: CheckCircle,
    containerClass: "border-emerald-200 bg-emerald-50",
    iconClass: "text-emerald-500",
    titleClass: "text-emerald-700",
    bodyClass: "text-emerald-600",
  },
  tip: {
    icon: Lightbulb,
    containerClass: "border-violet-200 bg-violet-50",
    iconClass: "text-violet-500",
    titleClass: "text-violet-700",
    bodyClass: "text-violet-600",
  },
};

export function Callout({
  type = "info",
  title,
  children,
  className,
}: CalloutProps) {
  const config = calloutConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "my-6 rounded-xl border p-4",
        config.containerClass,
        className
      )}
    >
      <div className="flex gap-3">
        <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0", config.iconClass)} />
        <div className="flex-1 min-w-0">
          {title && (
            <p className={cn("font-semibold mb-1 text-sm", config.titleClass)}>
              {title}
            </p>
          )}
          <div className={cn("text-sm leading-relaxed", config.bodyClass)}>{children}</div>
        </div>
      </div>
    </div>
  );
}
