import { GradientText } from "@/registry/ui/gradient-text";

export function Preview() {
  return (
    <p className="text-center text-4xl font-semibold tracking-tighter">
      <GradientText>Light travels.</GradientText>
      <br />
      <GradientText variant="polar">Signals follow.</GradientText>
    </p>
  );
}

export const usage = `import { GradientText } from "@/components/neoncite/gradient-text";

export function Demo() {
  return (
    <p className="text-center text-4xl font-semibold tracking-tighter">
      <GradientText>Light travels.</GradientText>
      <br />
      <GradientText variant="polar">Signals follow.</GradientText>
    </p>
  );
}
`;
