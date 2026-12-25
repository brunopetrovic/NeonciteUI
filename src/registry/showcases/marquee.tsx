import { Marquee } from "@/registry/ui/marquee";

export function Preview() {
  return (
    <Marquee
      className="max-w-80"
      items={["✦ Prism", "◈ Array", "▲ Summit", "◉ Helix", "◇ Scope"]}
    />
  );
}

export const usage = `import { Marquee } from "@/components/neoncite/marquee";

export function Demo() {
  return (
    <Marquee
      className="max-w-80"
      items={["✦ Prism", "◈ Array", "▲ Summit", "◉ Helix", "◇ Scope"]}
    />
  );
}
`;
