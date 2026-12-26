import { useState } from "react";
import { Calendar } from "@/registry/ui/calendar";

export const usage = `import { Calendar } from "@/components/neoncite/calendar"
import { useState } from "react"

export function Demo() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  return <Calendar mode="single" selected={date} onSelect={setDate} />
}`;

export function Preview() {
  const [selected, setSelected] = useState<Date | undefined>(() => new Date(2026, 6, 31));
  return (
    <div className="rounded-[14px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] inline-block max-w-full">
      <Calendar
        mode="single"
        defaultMonth={new Date(2026, 6, 1)}
        today={new Date(2026, 6, 31)}
        selected={selected}
        onSelect={setSelected}
      />
    </div>
  );
}
