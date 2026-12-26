import { SearchInput } from "@/registry/ui/search-input";
export function Preview() {
  return (
    <SearchInput aria-label="Search services" className="w-72" placeholder="Search services…" />
  );
}
export const usage = `import { SearchInput } from "@/components/neoncite/search-input";

export function Demo() {
  return <SearchInput aria-label="Search services" className="w-72" placeholder="Search services…" />;
}
`;
