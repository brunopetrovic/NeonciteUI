import { DataList, DataListItem, DataListLabel, DataListValue } from "@/registry/ui/data-list";
export function Preview() {
  return (
    <DataList className="w-72">
      <DataListItem>
        <DataListLabel>Region</DataListLabel>
        <DataListValue>fra-1</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Runtime</DataListLabel>
        <DataListValue>node-22</DataListValue>
      </DataListItem>
    </DataList>
  );
}
export const usage = `import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@/components/neoncite/data-list";

export function Demo() {
  return (
    <DataList className="w-72">
      <DataListItem>
        <DataListLabel>Region</DataListLabel>
        <DataListValue>fra-1</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Runtime</DataListLabel>
        <DataListValue>node-22</DataListValue>
      </DataListItem>
    </DataList>
  );
}
`;
