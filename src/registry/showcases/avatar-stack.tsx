import { AvatarStack } from "@/registry/ui/avatar-stack";

export function Preview() {
  return (
    <AvatarStack
      size="lg"
      members={["Ada Wu", "Kim Perez", "Ali Shah", "Jae Li", "Cam Roy", "Ash Kim"].map((name) => ({
        name,
      }))}
    />
  );
}

export const usage = `import { AvatarStack } from "@/components/neoncite/avatar-stack";

export function Demo() {
  return (
    <AvatarStack
      size="lg"
      members={["Ada Wu", "Kim Perez", "Ali Shah", "Jae Li", "Cam Roy", "Ash Kim"].map((name) => ({
        name,
      }))}
    />
  );
}
`;
