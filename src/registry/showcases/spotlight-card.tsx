import { useState } from "react";
import { Fingerprint } from "lucide-react";
import { Switch } from "@/registry/ui/switch";
import { SpotlightCard } from "@/registry/ui/spotlight-card";

export function Preview() {
  const [enabled, setEnabled] = useState(true);
  return (
    <SpotlightCard className="w-72 max-w-full">
      <div className="flex items-center justify-between">
        <Fingerprint aria-hidden size={32} className="text-neon-pink" />
        <Switch aria-label="Demo biometric lock" checked={enabled} onCheckedChange={setEnabled} />
      </div>
      <p className="mt-4 font-medium">Biometric lock</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Demo · {enabled ? "Enabled" : "Disabled"}
      </p>
    </SpotlightCard>
  );
}

export const usage = `import { useState } from "react";
import { Fingerprint } from "lucide-react";
import { Switch } from "@/components/neoncite/switch";
import { SpotlightCard } from "@/components/neoncite/spotlight-card";

export function Demo() {
  const [enabled, setEnabled] = useState(true);
  return (
    <SpotlightCard className="w-72 max-w-full">
      <div className="flex items-center justify-between">
        <Fingerprint aria-hidden size={32} className="text-neon-pink" />
        <Switch aria-label="Demo biometric lock" checked={enabled} onCheckedChange={setEnabled} />
      </div>
      <p className="mt-4 font-medium">Biometric lock</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Demo · {enabled ? "Enabled" : "Disabled"}
      </p>
    </SpotlightCard>
  );
}
`;
