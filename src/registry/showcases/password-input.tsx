import { PasswordInput } from "@/registry/ui/password-input";
export function Preview() {
  return <PasswordInput aria-label="Password" className="w-72" placeholder="••••••••••" />;
}
export const usage = `import { PasswordInput } from "@/components/neoncite/password-input";

export function Demo() {
  return <PasswordInput aria-label="Password" className="w-72" placeholder="••••••••••" />;
}
`;
