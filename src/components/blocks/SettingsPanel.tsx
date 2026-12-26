"use client";
import { useId, useState } from "react";
import { Bell, KeyRound, User } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Label } from "@/registry/ui/label";
import { Separator } from "@/registry/ui/separator";
import { Switch } from "@/registry/ui/switch";

const pages = [
  { name: "Profile", icon: User },
  { name: "Notifications", icon: Bell },
  { name: "Security", icon: KeyRound },
];
const initial = {
  name: "Operator 07",
  email: "operator@example.com",
  alerts: true,
  digest: false,
  releases: true,
  lock: true,
  signIn: true,
};
const options = [
  [
    {
      key: "alerts",
      title: "Operational alerts",
      description: "Receive critical runtime notifications.",
    },
  ],
  [
    {
      key: "digest",
      title: "Weekly digest",
      description: "Summarize workspace activity every Monday.",
    },
    {
      key: "releases",
      title: "Deployment updates",
      description: "Include release results in your inbox.",
    },
  ],
  [
    {
      key: "lock",
      title: "Session lock",
      description: "Require sign-in after 15 minutes of inactivity.",
    },
    { key: "signIn", title: "Sign-in notices", description: "Flag sign-ins from new devices." },
  ],
] as const;

export function SettingsPanel() {
  const id = useId();
  const [page, setPage] = useState(0);
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [notice, setNotice] = useState("");
  const dirty = (Object.keys(initial) as Array<keyof typeof initial>).some(
    (key) => draft[key] !== saved[key],
  );
  function update(patch: Partial<typeof initial>) {
    setDraft({ ...draft, ...patch });
    setNotice("");
  }
  return (
    <div className="@container rounded-[18px] border border-hairline bg-surface-0">
      <div className="grid gap-5 p-5 @3xl:grid-cols-[200px_1fr]">
        <nav
          aria-label="Settings sections"
          className="space-y-1 font-mono text-[11px] uppercase tracking-wider"
        >
          {pages.map(({ name, icon: Icon }, i) => (
            <button
              type="button"
              key={name}
              onClick={() => setPage(i)}
              aria-pressed={page === i}
              className="flex w-full items-center gap-2 rounded-[9px] border border-transparent px-3 py-2 text-muted-foreground hover:text-foreground focus-visible:outline-ring aria-pressed:border-neon-pink/30 aria-pressed:bg-neon-pink/10 aria-pressed:text-neon-pink"
            >
              <Icon aria-hidden className="h-3.5 w-3.5" /> {name}
            </button>
          ))}
        </nav>
        <form
          className="min-w-0"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.name.trim()) {
              setPage(0);
              setNotice("Enter a display name.");
              return;
            }
            if (!e.currentTarget.checkValidity()) {
              setNotice("Enter a valid email address.");
              return;
            }
            const next = { ...draft, name: draft.name.trim() };
            setDraft(next);
            setSaved(next);
            setNotice("All changes saved locally.");
          }}
        >
          <h3 className="font-mono text-lg font-bold text-foreground">
            {pages[page].name} settings
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Demo only. Changes across all sections last until reload.
          </p>
          <Separator className="my-5" />
          <div hidden={page !== 0}>
            <div className="grid gap-4 @4xl:grid-cols-2">
              <div>
                <Label htmlFor={id + "-name"}>Display name</Label>
                <Input
                  required
                  maxLength={70}
                  id={id + "-name"}
                  className="mt-2"
                  value={draft.name}
                  onChange={(e) => update({ name: e.target.value })}
                  onInvalid={() => setPage(0)}
                />
              </div>
              <div>
                <Label htmlFor={id + "-email"}>Email</Label>
                <Input
                  required
                  type="email"
                  id={id + "-email"}
                  className="mt-2"
                  value={draft.email}
                  onChange={(e) => update({ email: e.target.value })}
                  onInvalid={() => setPage(0)}
                />
              </div>
            </div>
          </div>
          {options[page].map(({ key, title, description }) => (
            <div
              key={key}
              className="mt-5 flex items-center justify-between gap-3 rounded-[12px] border border-hairline bg-surface-1 p-4"
            >
              <div>
                <Label htmlFor={id + key}>{title}</Label>
                <p className="mt-1 text-xs text-muted-foreground">{description}</p>
              </div>
              <Switch
                className="shrink-0"
                id={id + key}
                checked={draft[key]}
                onCheckedChange={(v) => update({ [key]: v })}
              />
            </div>
          ))}
          <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
            <p role="status" className="me-auto text-xs text-muted-foreground">
              {notice || (dirty ? "Unsaved changes" : "")}
            </p>
            {dirty && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  setDraft(saved);
                  setNotice("Changes discarded.");
                }}
              >
                Discard
              </Button>
            )}
            <Button type="submit" disabled={!dirty} variant="primary">
              Save changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
