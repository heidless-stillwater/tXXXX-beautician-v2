import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="rounded-lg bg-primary/20 p-2">
        <Sparkles className="h-[25px] w-[25px] text-primary-foreground" />
      </div>
      <span className="font-headline text-[23px] font-bold text-foreground">
        BeautiPro
      </span>
    </div>
  );
}
