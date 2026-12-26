"use client";
import { toast } from "@/registry/ui/sonner";
export { Toaster, toast } from "@/registry/ui/sonner";

export function useToast() {
  return {
    toast: ({
      title,
      description,
      variant = "default",
      duration,
      action,
    }: {
      title: string;
      description?: string;
      variant?: "default" | "destructive" | "success";
      duration?: number;
      action?: { label: string; onClick: () => void };
    }) => {
      const notify =
        variant === "destructive" ? toast.error : variant === "success" ? toast.success : toast;
      return notify(title, { description, duration, action });
    },
    dismiss: toast.dismiss,
  };
}
