"use client";
import { useState } from "react";
import { Laptop, Smartphone, Monitor } from "lucide-react";
import { Button } from "@/registry/ui/button";
const devices = [
  { name: "Studio laptop", icon: Laptop, details: "Chrome · Current device" },
  { name: "Test phone", icon: Smartphone, details: "Safari · 2 hours ago" },
  { name: "Lab workstation", icon: Monitor, details: "Firefox · Yesterday" },
];
export function ActiveSessions() {
  const [sessions, setSessions] = useState(devices);
  const [pending, setPending] = useState("");
  const [message, setMessage] = useState("");
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Security demo · Local only
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Active sessions</h2>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setSessions(devices);
              setPending("");
              setMessage("Sample sessions restored");
            }}
          >
            Restore sample
          </Button>
        </div>
        <ul className="divide-y divide-hairline">
          {sessions.map((device, i) => (
            <li key={device.name} className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <device.icon className="text-neon-cyan" />
                  <div>
                    <h3>{device.name}</h3>
                    <span className="text-xs text-muted-foreground">{device.details}</span>
                  </div>
                </div>
                {i ? (
                  <Button
                    type="button"
                    size="sm"
                    aria-label={`End session on ${device.name}`}
                    onClick={() => {
                      setPending(device.name);
                      setMessage("");
                    }}
                  >
                    End session
                  </Button>
                ) : (
                  <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
                    This device
                  </span>
                )}
              </div>
              {pending === device.name && (
                <div className="rounded-xl border border-hairline bg-surface-0 p-4 flex flex-wrap items-center justify-between gap-3 mt-4">
                  <span>Remove {device.name} from this demo?</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button type="button" size="sm" onClick={() => setPending("")}>
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => {
                        setSessions(sessions.filter((s) => s !== device));
                        setMessage(`Removed ${device.name}`);
                        setPending("");
                      }}
                    >
                      Confirm
                    </Button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
        <p role="status" className="text-xs text-muted-foreground mt-3">
          {message || `${sessions.length} sample sessions`}
        </p>
      </div>
    </section>
  );
}
