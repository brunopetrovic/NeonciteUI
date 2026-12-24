import { Marker, MarkerContent } from "@/registry/ui/marker";
export function Preview() {
  return (
    <Marker className="w-64 max-w-full">
      <MarkerContent>New messages</MarkerContent>
    </Marker>
  );
}
export const usage = `import { Marker, MarkerContent } from "@/components/neoncite/marker";
export function Demo() {
  return (
    <Marker className="w-64 max-w-full">
      <MarkerContent>New messages</MarkerContent>
    </Marker>
  );
}
`;
