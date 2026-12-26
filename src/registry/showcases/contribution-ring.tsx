import { ContributionRing } from "@/registry/ui/contribution-ring";

export function Preview() {
  return <ContributionRing label="Commits" value={87} max={100} previous={64} />;
}

export const usage = `import { ContributionRing } from "@/components/neoncite/contribution-ring";

export function Demo() {
  return <ContributionRing label="Commits" value={87} max={100} previous={64} />;
}
`;
