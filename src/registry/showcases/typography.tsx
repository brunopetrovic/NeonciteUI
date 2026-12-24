import { Typography } from "@/registry/ui/typography";
export function Preview() {
  return (
    <div className="grid gap-2">
      <Typography as="span">Release notes</Typography>
      <Typography as="h3">Build complete</Typography>
      <Typography>
        Serving <Typography as="code">main</Typography> on the edge.
      </Typography>
    </div>
  );
}
export const usage = `import { Typography } from "@/components/neoncite/typography";
export function Demo() {
  return (
    <div className="grid gap-2">
      <Typography as="span">Release notes</Typography>
      <Typography as="h3">Build complete</Typography>
      <Typography>
        Serving <Typography as="code">main</Typography> on the edge.
      </Typography>
    </div>
  );
}
`;
