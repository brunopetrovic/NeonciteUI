"use client";
import { useId, useRef, useState } from "react";
import { ShieldCheck, ArrowRight, Fingerprint } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Badge } from "@/registry/ui/badge";
const demoEmail = "operator@example.com";
export function AuthSignin() {
  const [step, setStep] = useState<"email" | "confirm" | "session">("email");
  const [email, setEmail] = useState(demoEmail);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const hint = useId();
  const title = useRef<HTMLHeadingElement>(null);
  function go(next: typeof step) {
    setStep(next);
    setError("");
    title.current?.focus();
  }
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] overflow-hidden">
      <div className="grid @2xl:grid-cols-2">
        <div className="relative isolate flex flex-col justify-between gap-10 overflow-hidden bg-linear-to-br from-neon-pink/10 to-transparent p-6 @lg:p-10">
          <Fingerprint
            aria-hidden="true"
            strokeWidth={0.5}
            className="absolute -end-10 -bottom-16 -z-10 size-80 rotate-12 text-neon-pink/20"
          />
          <div>
            <Badge variant="pink">Sign-in demo</Badge>
            <h2 className="mt-6 font-mono text-3xl font-semibold leading-tight tracking-tight">
              Welcome back,
              <br />
              <span className="text-neon-cyan">operator.</span>
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">Local simulation · No email sent</p>
        </div>
        <div className="grid content-center gap-4 bg-surface-0 p-6 @lg:p-10">
          <h3
            tabIndex={-1}
            ref={title}
            className="text-xl font-semibold focus-visible:outline-ring"
          >
            {step === "email"
              ? "Sign in"
              : step === "confirm"
                ? "Preview your email"
                : "Demo workspace"}
          </h3>
          {step === "email" ? (
            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim().toLowerCase() !== demoEmail) {
                  setError("Use the sample address shown above.");
                  return;
                }
                go("confirm");
              }}
            >
              <p id={hint} className="text-sm text-muted-foreground">
                Try the passwordless flow with{" "}
                <strong className="text-foreground">{demoEmail}</strong>.
              </p>
              <label className="grid gap-2">
                Example email
                <Input
                  type="email"
                  autoComplete="off"
                  required
                  aria-describedby={hint}
                  aria-invalid={!!error}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                />
              </label>
              {error && (
                <p role="alert" className="text-neon-yellow">
                  {error}
                </p>
              )}
              <label className="flex flex-wrap items-center gap-3 text-xs">
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-neon-cyan focus-visible:outline-ring"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Keep the email filled after sign-out
              </label>
              <Button type="submit" variant="primary">
                Continue <ArrowRight />
              </Button>
            </form>
          ) : step === "confirm" ? (
            <>
              <div className="rounded-xl border border-hairline bg-surface-0 p-4">
                <p className="text-xs text-muted-foreground mb-3">To · {demoEmail}</p>
                <p className="mb-4">
                  Open your sample workspace using this simulated sign-in link.
                </p>
                <Button type="button" variant="neon" size="sm" onClick={() => go("session")}>
                  Open workspace
                </Button>
              </div>
              <Button type="button" variant="ghost" onClick={() => go("email")}>
                Go back
              </Button>
            </>
          ) : (
            <>
              <ShieldCheck className="text-neon-cyan" />
              <p role="status">Previewing as {demoEmail}</p>
              <Button
                type="button"
                onClick={() => {
                  if (!remember) setEmail("");
                  go("email");
                }}
              >
                Sign out
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
