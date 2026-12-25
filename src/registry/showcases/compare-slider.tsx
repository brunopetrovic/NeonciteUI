import { GlowField } from "@/registry/ui/glow-field";
import { CompareSlider } from "@/registry/ui/compare-slider";

export function Preview() {
  return (
    <CompareSlider
      label="Wireframe versus neon waveform"
      className="w-80 max-w-full"
      before={
        <div className="size-full bg-surface-2 p-3 font-mono text-xs">
          <GlowField className="grayscale" />
          Mono
        </div>
      }
      after={
        <div className="size-full bg-surface-0 p-3 text-right font-mono text-xs">
          <GlowField />
          Color
        </div>
      }
    />
  );
}

export const usage = `import { GlowField } from "@/components/neoncite/glow-field";
import { CompareSlider } from "@/components/neoncite/compare-slider";

export function Demo() {
  return (
    <CompareSlider
      label="Wireframe versus neon waveform"
      className="w-80 max-w-full"
      before={
        <div className="size-full bg-surface-2 p-3 font-mono text-xs">
          <GlowField className="grayscale" />
          Mono
        </div>
      }
      after={
        <div className="size-full bg-surface-0 p-3 text-right font-mono text-xs">
          <GlowField />
          Color
        </div>
      }
    />
  );
}
`;
