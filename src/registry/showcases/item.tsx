import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
} from "@/registry/ui/item";
export function Preview() {
  return (
    <Item>
      <ItemMedia>01</ItemMedia>
      <ItemContent>
        <ItemTitle>Edge network</ItemTitle>
        <ItemDescription>Frankfurt · 12 ms</ItemDescription>
      </ItemContent>
      <ItemActions>
        <span className="text-neon-green">Ready</span>
      </ItemActions>
    </Item>
  );
}
export const usage = `import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
} from "@/components/neoncite/item";
export function Demo() {
  return (
    <Item>
      <ItemMedia>01</ItemMedia>
      <ItemContent>
        <ItemTitle>Edge network</ItemTitle>
        <ItemDescription>Frankfurt · 12 ms</ItemDescription>
      </ItemContent>
      <ItemActions>
        <span className="text-neon-green">Ready</span>
      </ItemActions>
    </Item>
  );
}
`;
