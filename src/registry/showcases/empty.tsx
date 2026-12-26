import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/registry/ui/empty";
export function Preview() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>∅</EmptyMedia>
        <EmptyTitle>No deployments</EmptyTitle>
        <EmptyDescription>Push a commit to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <a className="text-sm text-neon-cyan underline" href="/docs/installation">
          Read the guide
        </a>
      </EmptyContent>
    </Empty>
  );
}
export const usage = `import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/neoncite/empty";
export function Demo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>∅</EmptyMedia>
        <EmptyTitle>No deployments</EmptyTitle>
        <EmptyDescription>Push a commit to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <a className="text-sm text-neon-cyan underline" href="/docs/installation">
          Read the guide
        </a>
      </EmptyContent>
    </Empty>
  );
}
`;
