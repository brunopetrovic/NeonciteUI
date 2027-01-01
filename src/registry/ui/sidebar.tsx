"use client";
import * as React from "react";
import { PanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/registry/ui/sheet";

type SidebarState = { open: boolean; mobile: boolean; toggle: () => void; id: string };
const SidebarContext = React.createContext<SidebarState | null>(null);
export function useSidebar() {
  const state = React.useContext(SidebarContext);
  if (!state) throw new Error("Wrap sidebar components in SidebarProvider");
  return state;
}
export function SidebarProvider({
  open,
  defaultOpen = true,
  onOpenChange,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (value: boolean) => void;
}) {
  const [local, setLocal] = React.useState(defaultOpen);
  const [mobile, setMobile] = React.useState(false);
  const id = React.useId();
  const [drawer, setDrawer] = React.useState(false);
  const trigger = React.useRef<HTMLElement | null>(null);
  React.useEffect(() => {
    const query = window.matchMedia("(max-width: 47.999rem)");
    function update() {
      setMobile(query.matches);
      setDrawer(false);
    }
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const visible = mobile ? drawer : (open ?? local);
  function toggle() {
    if (mobile) {
      trigger.current = document.activeElement as HTMLElement;
      setDrawer(!drawer);
    } else {
      setLocal(!visible);
      onOpenChange?.(!visible);
    }
  }
  return (
    <SidebarContext.Provider value={{ open: visible, mobile, toggle, id }}>
      <Sheet open={drawer} onOpenChange={setDrawer}>
        <div className={cn("flex w-full min-w-0", className)} {...props}>
          <SidebarFocusContext.Provider value={trigger}>{children}</SidebarFocusContext.Provider>
        </div>
      </Sheet>
    </SidebarContext.Provider>
  );
}
const SidebarFocusContext = React.createContext<React.RefObject<HTMLElement | null> | null>(null);
export function Sidebar({
  className,
  children,
  side = "left",
  label = "Navigation",
  ...props
}: React.ComponentPropsWithoutRef<"aside"> & { side?: "left" | "right"; label?: string }) {
  const { mobile, open, id } = useSidebar();
  const trigger = React.useContext(SidebarFocusContext);
  const content = (
    <aside
      aria-label={label}
      id={id}
      className={cn(
        "flex w-60 shrink-0 flex-col gap-2 border-hairline bg-surface-1 p-3 text-sm text-foreground",
        mobile ? "h-full w-full pt-12" : side === "left" ? "border-r" : "order-last border-l",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  );
  if (mobile)
    return (
      <SheetContent
        side={side}
        className="w-72 max-w-[90vw] p-0"
        onCloseAutoFocus={(event) => {
          if (trigger?.current?.isConnected) {
            event.preventDefault();
            trigger.current.focus();
          }
        }}
      >
        <SheetTitle className="sr-only">{label}</SheetTitle>
        <SheetDescription className="sr-only">Choose a destination</SheetDescription>
        {content}
      </SheetContent>
    );
  return open ? content : null;
}
export function SidebarTrigger({
  className,
  onClick,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"button">) {
  const { toggle, open, id } = useSidebar();
  return (
    <button
      type="button"
      aria-label="Toggle sidebar"
      aria-expanded={open}
      aria-controls={open ? id : undefined}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-lg border border-hairline hover:bg-surface-3 focus-visible:outline-ring",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) toggle();
      }}
      {...props}
    >
      {children ?? <PanelLeft size={16} />}
    </button>
  );
}

export function SidebarContent({ className, ...props }: React.ComponentPropsWithoutRef<"nav">) {
  return <nav className={cn("min-h-0 flex-1 overflow-y-auto", className)} {...props} />;
}

export function SidebarHeader({ className, ...props }: React.ComponentPropsWithoutRef<"header">) {
  return (
    <header className={cn("flex items-center gap-2 p-2 font-semibold", className)} {...props} />
  );
}

export function SidebarFooter({ className, ...props }: React.ComponentPropsWithoutRef<"footer">) {
  return (
    <footer
      className={cn("mt-auto flex items-center gap-2 border-t border-hairline p-2", className)}
      {...props}
    />
  );
}

export function SidebarGroup({ className, ...props }: React.ComponentPropsWithoutRef<"section">) {
  return <section className={cn("grid gap-1", className)} {...props} />;
}

export function SidebarGroupLabel({
  as: Heading = "h3",
  className,
  ...props
}: React.ComponentPropsWithoutRef<"h3"> & { as?: "h2" | "h3" | "h4" | "h5" | "h6" }) {
  return (
    <Heading
      className={cn("px-2 py-1 font-mono text-xs uppercase text-muted-foreground", className)}
      {...props}
    />
  );
}

export function SidebarMenu({ className, ...props }: React.ComponentPropsWithoutRef<"ul">) {
  return <ul className={cn("grid gap-1", className)} {...props} />;
}

export function SidebarMenuItem({ className, ...props }: React.ComponentPropsWithoutRef<"li">) {
  return <li className={cn("min-w-0", className)} {...props} />;
}

export function SidebarMenuButton({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "flex w-full items-center gap-2 rounded-lg px-2 py-2 hover:bg-surface-3 aria-current:bg-primary/10 aria-current:text-primary focus-visible:outline-ring",
        className,
      )}
      {...props}
    />
  );
}

export function SidebarInset({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("min-w-0 flex-1", className)} {...props} />;
}
