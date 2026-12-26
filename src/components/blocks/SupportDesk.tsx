"use client";
import { useState } from "react";
import { Inbox, CheckCircle2, Send, AtSign, Star, CornerUpLeft } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Textarea } from "@/registry/ui/textarea";

const initialTickets = [
  {
    id: 304,
    person: "Eva Chen",
    subject: "Export missing the last column",
    message:
      "I downloaded the March report. The notes column is visible in the grid but missing in the CSV. Can you help?",
    tag: "Reports",
    starred: true,
    resolved: false,
  },
  {
    id: 302,
    person: "Theo Kim",
    subject: "Changing our invoice address",
    message: "Where can I update the billing address before our next renewal?",
    tag: "Billing",
    starred: false,
    resolved: false,
  },
  {
    id: 299,
    person: "Mara Luna",
    subject: "New team invitations",
    message: "Thanks for resetting the invite. Our two new editors are in!",
    tag: "Access",
    starred: false,
    resolved: true,
  },
].map((ticket) => ({ ...ticket, draft: "", replies: [] as string[] }));
type Ticket = (typeof initialTickets)[number];
export function SupportDesk() {
  const [tickets, setTickets] = useState(initialTickets);
  const [filter, setFilter] = useState("Inbox");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(304);
  const [log, setLog] = useState("Demo inbox · No mail is sent");
  function belongs(t: Ticket, folder: string) {
    return folder === "Starred" ? t.starred : folder === "Resolved" ? t.resolved : !t.resolved;
  }
  const visible = tickets.filter(
    (t) =>
      belongs(t, filter) &&
      [t.person, t.subject, t.tag, String(t.id)]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const ticket = visible.find((t) => t.id === active) ?? visible[0];
  function update(patch: Partial<Ticket>) {
    setTickets(tickets.map((t) => (t.id === ticket.id ? { ...t, ...patch } : t)));
  }
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="grid @4xl:grid-cols-[17rem_1fr]">
        <div className="space-y-4 border-b border-hairline bg-surface-1 p-4 @4xl:border-e @4xl:border-b-0">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Inbox className="text-neon-cyan" aria-hidden />
            Relay desk
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {["Inbox", "Starred", "Resolved"].map((folder) => (
              <button
                type="button"
                className="rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs hover:border-neon-cyan focus-visible:outline-ring aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
                aria-pressed={filter === folder}
                key={folder}
                onClick={() => setFilter(folder)}
              >
                {folder} · {tickets.filter((t) => belongs(t, folder)).length}
              </button>
            ))}
          </div>
          <Input
            aria-label="Search tickets"
            type="search"
            placeholder="Find a conversation"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="space-y-1">
            {visible.map((t) => (
              <button
                type="button"
                key={t.id}
                className="block w-full rounded-xl border border-transparent p-3 text-start hover:bg-surface-2 aria-pressed:border-neon-pink/30 aria-pressed:bg-neon-pink/10"
                aria-pressed={ticket.id === t.id}
                onClick={() => setActive(t.id)}
              >
                <span className="flex flex-wrap items-center justify-between gap-3">
                  <strong>{t.person}</strong>
                  <span className="text-xs leading-relaxed text-muted-foreground">#{t.id}</span>
                </span>
                <span className="my-1 block truncate text-muted-foreground">{t.subject}</span>
                <span className="font-mono text-xs tracking-wide text-neon-cyan">
                  {t.draft ? "Draft" : t.tag}
                  {t.starred ? " ★" : ""} · {1 + t.replies.length} msgs
                </span>
              </button>
            ))}
            {!visible.length && (
              <p className="text-xs leading-relaxed text-muted-foreground">
                No tickets in this view
              </p>
            )}
          </div>
        </div>
        <div className="min-w-0">
          {ticket ? (
            <div className="space-y-5 p-4 @lg:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
                  Ticket #{ticket.id} · {ticket.tag}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    aria-pressed={ticket.starred}
                    aria-label="Star ticket"
                    className="aria-pressed:text-neon-yellow"
                    onClick={() => update({ starred: !ticket.starred })}
                  >
                    <Star fill={ticket.starred ? "currentColor" : "none"} />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="neon"
                    onClick={() => {
                      update({ resolved: !ticket.resolved });
                      setLog("#" + ticket.id + (ticket.resolved ? " reopened" : " resolved"));
                    }}
                  >
                    {ticket.resolved ? (
                      <>
                        <CornerUpLeft />
                        Reopen
                      </>
                    ) : (
                      <>
                        <CheckCircle2 />
                        Resolve
                      </>
                    )}
                  </Button>
                </div>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">{ticket.subject}</h3>
              <article className="rounded-xl border border-hairline bg-surface-1 p-4">
                <h4 className="mb-3 flex items-center gap-2 font-semibold">
                  <AtSign className="text-neon-cyan" aria-hidden size={16} />
                  {ticket.person}
                </h4>
                <p className="leading-relaxed">{ticket.message}</p>
              </article>
              {ticket.replies.map((reply, i) => (
                <div
                  className="ms-5 rounded-xl border border-neon-pink/30 bg-neon-pink/5 p-4"
                  key={i}
                >
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
                    You · Demo reply
                  </p>
                  <p className="mt-2 whitespace-pre-wrap [overflow-wrap:anywhere]">{reply}</p>
                </div>
              ))}
              {!ticket.resolved && (
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!ticket.draft.trim()) return;
                    update({ draft: "", replies: [...ticket.replies, ticket.draft.trim()] });
                    setLog("Reply added to #" + ticket.id + " · Local only");
                  }}
                >
                  <Textarea
                    value={ticket.draft}
                    maxLength={700}
                    aria-label="Reply draft"
                    placeholder="Write a local reply…"
                    onChange={(e) => update({ draft: e.target.value })}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={!!ticket.draft}
                      onClick={() =>
                        update({
                          draft:
                            "Hi " +
                            ticket.person.split(" ")[0] +
                            ", thanks for reaching out. I’m looking into this now.",
                        })
                      }
                    >
                      Insert greeting
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      disabled={!ticket.draft.trim()}
                    >
                      <Send />
                      Add reply
                    </Button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <div className="grid min-h-56 place-content-center gap-4 text-center">
              <p>Nothing to review</p>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setFilter(tickets.some((t) => !t.resolved) ? "Inbox" : "Resolved");
                  setQuery("");
                }}
              >
                Show tickets
              </Button>
            </div>
          )}
          <p
            role="status"
            className="border-t border-hairline p-4 font-mono text-xs text-muted-foreground"
          >
            {log}
          </p>
        </div>
      </div>
    </section>
  );
}
