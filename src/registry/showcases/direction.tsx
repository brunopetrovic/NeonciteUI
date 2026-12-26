import { DirectionProvider } from "@/registry/ui/direction";
export function Preview() {
  return (
    <DirectionProvider dir="rtl" lang="ar" className="w-56 rounded-xl border border-hairline p-4">
      <span className="border-s-2 border-primary ps-3">مرحبًا بالعالم</span>
    </DirectionProvider>
  );
}
export const usage = `import { DirectionProvider } from "@/components/neoncite/direction";
export function Demo() {
  return (
    <DirectionProvider dir="rtl" lang="ar" className="w-56 rounded-xl border border-hairline p-4">
      <span className="border-s-2 border-primary ps-3">مرحبًا بالعالم</span>
    </DirectionProvider>
  );
}
`;
