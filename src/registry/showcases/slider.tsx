import { useState } from "react";
import { Slider } from "@/registry/ui/slider";

export function Preview() {
  const [values, setValues] = useState([24, 72]);
  return (
    <div className="w-64 max-w-full space-y-4">
      <div className="flex justify-between font-mono text-xs">
        <span>CPU range</span>
        <span className="text-neon-yellow">
          {values[0]}–{values[1]}%
        </span>
      </div>
      <Slider
        aria-label="CPU range"
        minStepsBetweenThumbs={1}
        value={values}
        onValueChange={setValues}
      />
    </div>
  );
}

export const usage = `import { Slider } from "@/components/neoncite/slider"

export function Demo() {
  return (
    <Slider
      aria-label="CPU range"
      defaultValue={[24, 72]}
      minStepsBetweenThumbs={1}
      className="w-64"
    />
  )
}`;
