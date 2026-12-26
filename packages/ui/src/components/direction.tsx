"use client";
import type * as React from "react";
import { DirectionProvider as RadixDirection } from "@radix-ui/react-direction";

export function DirectionProvider({
  dir,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<"div">, "dir"> & { dir: "ltr" | "rtl" }) {
  return (
    <RadixDirection dir={dir}>
      <div dir={dir} {...props}>
        {children}
      </div>
    </RadixDirection>
  );
}
export { useDirection } from "@radix-ui/react-direction";
