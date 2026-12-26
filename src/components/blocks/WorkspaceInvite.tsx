"use client";
import { useState } from "react";
import { Boxes, MailPlus, X } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const roles = ["Reader", "Editor", "Admin"];
type Invite = { email: string; role: string };
export function WorkspaceInvite() {
  const [queue, setQueue] = useState<Invite[]>([]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(roles[0]);
  const normalized = email.trim().toLowerCase();
  const duplicate = queue.some((i) => i.email === normalized);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid gap-6 @3xl:grid-cols-2">
        <div>
          <Boxes className="mb-5 text-neon-cyan" size={32} />
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Lab workspace · Demo
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Invite collaborators</h2>
          <p className="text-sm text-muted-foreground my-3">
            Draft a guest list using sample addresses. Nothing is sent or saved.
          </p>
          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (duplicate || !normalized) return;
              setQueue([...queue, { email: normalized, role }]);
              setEmail("");
            }}
          >
            <label className="grid gap-2">
              Email address
              <Input
                type="email"
                autoComplete="off"
                placeholder="guest@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={duplicate}
              />
            </label>
            {duplicate && (
              <p role="alert" className="text-neon-yellow">
                Already on the guest list.
              </p>
            )}
            <SegmentedControl
              label="Access level"
              value={role}
              onValueChange={setRole}
              options={roles.map((value) => ({ value, label: value }))}
            />
            <Button type="submit" variant="neon" disabled={duplicate || !normalized}>
              <MailPlus />
              Add to list
            </Button>
          </form>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4">
          <h3 className="flex flex-wrap items-center justify-between gap-3 mb-4">
            Guest list{" "}
            <span
              className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs"
              role="status"
            >
              {queue.length} drafted
            </span>
          </h3>
          {queue.length ? (
            <ul className="divide-y divide-hairline">
              {queue.map((entry) => (
                <li
                  key={entry.email}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div>
                    {entry.email}
                    <p className="text-xs text-muted-foreground">{entry.role}</p>
                  </div>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={`Remove ${entry.email}`}
                    onClick={() => setQueue(queue.filter((i) => i.email !== entry.email))}
                  >
                    <X />
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-xs text-muted-foreground grid min-h-32 place-items-center rounded-lg border border-dashed border-hairline p-4 text-center">
              Your first collaborator will appear here.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
