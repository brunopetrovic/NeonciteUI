import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// A native fragment target works before hydration and skips every navigation region.
export function SiteMain({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <main id="main-content" tabIndex={-1} className={cn("scroll-mt-20", className)}>
      {children}
    </main>
  );
}
