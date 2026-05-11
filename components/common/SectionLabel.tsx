import { cn } from "@/lib/utils";

type SectionLabelProps = {
  label: string;
  index?: string;
  align?: "between" | "left";
  light?: boolean;
  className?: string;
};

export function SectionLabel({ label, index, align = "between", light, className }: SectionLabelProps) {
  return (
    <div
      data-gsap-reveal
      className={cn(
        "mb-12 flex gap-4 border-b pb-4 text-[0.65rem] font-black uppercase tracking-normal",
        align === "between" ? "items-center justify-between" : "items-start justify-start",
        light ? "border-white/15 text-white" : "border-black/10 text-navy",
        className,
      )}
    >
      <span>{label}</span>
      {index ? <span className={light ? "text-white/55" : "text-muted"}>{index}</span> : null}
    </div>
  );
}
