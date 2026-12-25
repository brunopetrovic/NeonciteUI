import { useId, useState } from "react";
import { MotionControl, useMotionLayers } from "@/registry/ui/motion-control";

const bars = [510, 780, 600, 920, 660, 840, 500, 720, 550, 940, 600, 810].map((period) => ({
  period,
  frames: [{ transform: "scaleY(.28)" }, { transform: "scaleY(1)" }],
}));

export function Preview() {
  const id = useId();
  const [playing, setPlaying] = useState(true);
  const ref = useMotionLayers(bars, playing);
  return (
    <div className="grid justify-items-center gap-5">
      <div id={id} ref={ref} aria-hidden className="flex h-16 items-center gap-1">
        {bars.map(({ period }, index) => (
          <span
            key={index}
            className="w-2 rounded-full bg-linear-to-b from-neon-cyan via-neon-blue to-neon-purple"
            style={{ height: period / 15 }}
          />
        ))}
      </div>
      <MotionControl
        label="waveform"
        controls={id}
        playing={playing}
        onPlayingChange={setPlaying}
      />
      <span className="hidden text-sm text-muted-foreground motion-reduce:block">
        Reduced motion
      </span>
    </div>
  );
}

export const usage = `import { useId, useState } from "react";
import { MotionControl, useMotionLayers } from "@/components/neoncite/motion-control";

const bars = [510, 780, 600, 920, 660, 840, 500, 720, 550, 940, 600, 810].map((period) => ({
  period,
  frames: [{ transform: "scaleY(.28)" }, { transform: "scaleY(1)" }],
}));

export function Demo() {
  const id = useId();
  const [playing, setPlaying] = useState(true);
  const ref = useMotionLayers(bars, playing);
  return (
    <div className="grid justify-items-center gap-5">
      <div id={id} ref={ref} aria-hidden className="flex h-16 items-center gap-1">
        {bars.map(({ period }, index) => (
          <span
            key={index}
            className="w-2 rounded-full bg-linear-to-b from-neon-cyan via-neon-blue to-neon-purple"
            style={{ height: period / 15 }}
          />
        ))}
      </div>
      <MotionControl label="waveform" controls={id} playing={playing} onPlayingChange={setPlaying} />
      <span className="hidden text-sm text-muted-foreground motion-reduce:block">Reduced motion</span>
    </div>
  );
}
`;
