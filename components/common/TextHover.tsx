import { cn } from "@/lib/utils";

type TextHoverProps = {
  children: React.ReactNode;
  className?: string;
};

export function TextHover({ children, className }: TextHoverProps) {
  return (
    <span className={cn("text-hover", className)}>
      <span className="text-hover__inner">
        <span className="text-hover__elem text-hover__elem-1">{children}</span>
        <span className="text-hover__elem text-hover__elem-2" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );
}
