import { BubbleGroup, Bubble, BubbleContent } from "@/registry/ui/bubble";
export function Preview() {
  return (
    <BubbleGroup className="w-64 max-w-full">
      <Bubble>
        <BubbleContent>Build ready?</BubbleContent>
      </Bubble>
      <Bubble align="end" variant="accent">
        All checks passed.
      </Bubble>
    </BubbleGroup>
  );
}
export const usage = `import { BubbleGroup, Bubble, BubbleContent } from "@/components/neoncite/bubble";
export function Demo() {
  return (
    <BubbleGroup className="w-64 max-w-full">
      <Bubble>
        <BubbleContent>Build ready?</BubbleContent>
      </Bubble>
      <Bubble align="end" variant="accent">
        All checks passed.
      </Bubble>
    </BubbleGroup>
  );
}
`;
