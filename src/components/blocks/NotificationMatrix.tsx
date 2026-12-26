"use client";
import { useState } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Switch } from "@/registry/ui/switch";
const events = ["Build failures", "Deployments", "New mentions", "Weekly digest"];
const channels = ["Inbox", "Email", "Push"];
const initial = [
  [true, true, true],
  [true, false, false],
  [true, true, false],
  [false, true, false],
];
export function NotificationMatrix() {
  const [matrix, setMatrix] = useState(initial);
  const total = matrix.flat().filter(Boolean).length;
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Delivery settings · Demo
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Notification routes</h2>
          </div>
          <Bell className="text-neon-cyan" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-56 text-start">
            <thead>
              <tr className="border-b border-hairline">
                <th className="py-3 text-start font-medium">Event</th>
                {channels.map((channel) => (
                  <th
                    key={channel}
                    className="px-1 text-center text-xs font-medium text-muted-foreground"
                  >
                    {channel}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {events.map((event, i) => (
                <tr key={event} className="border-b border-hairline last:border-0">
                  <th scope="row" className="py-5 pe-2 text-start font-normal">
                    {event}
                  </th>
                  {channels.map((channel, j) => (
                    <td key={channel} className="text-center">
                      <Switch
                        aria-label={`${event} via ${channel}`}
                        checked={matrix[i][j]}
                        onCheckedChange={(checked) =>
                          setMatrix(
                            matrix.map((row, r) =>
                              r === i ? row.map((v, c) => (c === j ? checked : v)) : row,
                            ),
                          )
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-0 p-4 mt-5">
          <p role="status">{total} active routes</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              size="sm"
              onClick={() => setMatrix(matrix.map((row) => row.map(() => false)))}
            >
              Mute all
            </Button>
            <Button type="button" size="sm" variant="neon" onClick={() => setMatrix(initial)}>
              Restore
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
