import { Switch } from "@/registry/ui/switch";

export const usage = `import { Switch } from "@/components/neoncite/switch"

export function Demo() {
  return (
    <label className="flex items-center justify-between gap-6">
      Notifications <Switch defaultChecked />
    </label>
  )
}`;

export function Preview() {
  return (
    <div className="grid gap-4 text-sm">
      <label className="flex items-center justify-between gap-6">
        Notifications <Switch defaultChecked />
      </label>
      <label className="flex items-center justify-between gap-6">
        Auto deploy <Switch />
      </label>
    </div>
  );
}
