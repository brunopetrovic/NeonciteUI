"use client";
import { useId, useState } from "react";
import { Fingerprint, Laptop, ShieldCheck } from "lucide-react";
import { Badge } from "@/registry/ui/badge";
import { Button } from "@/registry/ui/button";
import { Field, FieldLabel, FieldDescription, FieldError } from "@/registry/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/registry/ui/input-otp";

const demoCode = "264819";
export function DevicePairing() {
  const id = useId();
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [paired, setPaired] = useState(false);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-1 text-foreground">
      <div className="grid @2xl:grid-cols-2">
        <div className="relative isolate grid place-items-center overflow-hidden bg-surface-0 p-6 text-center">
          <div aria-hidden className="absolute inset-0 -z-10 grid place-items-center">
            {[140, 215, 290, 365, 440].map((d) => (
              <span
                key={d}
                style={{ width: d, height: d }}
                className="absolute rounded-full border border-neon-cyan/15"
              />
            ))}
            <span className="size-56 rounded-full bg-neon-cyan/10 blur-3xl" />
          </div>
          <div className="grid place-items-center gap-4 py-5">
            <div className="rounded-3xl border border-neon-cyan/50 bg-surface-1 p-4 text-neon-cyan shadow-[var(--glow-cyan)]">
              {paired ? <ShieldCheck size={36} /> : <Laptop size={36} />}
            </div>
            <span className="text-sm font-semibold">Studio laptop</span>
            <Badge variant={paired ? "green" : "cyan"}>
              {paired ? "Paired" : "Waiting for code"}
            </Badge>
          </div>
        </div>
        <div className="flex flex-col justify-center p-5 @3xl:p-10">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
            <Fingerprint size={16} />
            Pairing demo
          </div>
          <h2 className="my-4 text-2xl font-semibold tracking-tight" aria-live="polite">
            {paired ? "Device paired" : "Connect a device"}
          </h2>
          {paired ? (
            <div>
              <p className="mb-5 text-sm text-muted-foreground">
                The simulation is complete. No device has been granted access.
              </p>
              <Button type="button" onClick={() => setPaired(false)}>
                Unpair device
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (code === demoCode) {
                  setPaired(true);
                  setError(false);
                  setCode("");
                } else setError(true);
              }}
            >
              <Field>
                <FieldLabel htmlFor={id}>Six-digit pairing code</FieldLabel>
                <FieldDescription id={id + "-hint"}>
                  Use the demo code{" "}
                  <strong className="font-mono text-foreground">{demoCode}</strong>. No account
                  required.
                </FieldDescription>
                <InputOTP
                  id={id}
                  dir="ltr"
                  maxLength={6}
                  pattern="[0-9]*"
                  inputMode="numeric"
                  autoComplete="off"
                  autoCorrect="off"
                  aria-invalid={error}
                  aria-describedby={id + "-hint" + (error ? " " + id + "-error" : "")}
                  value={code}
                  onChange={(value) => {
                    setCode(value);
                    setError(false);
                  }}
                >
                  <InputOTPGroup className="my-2 w-full" dir="ltr">
                    {Array.from({ length: 6 }, (_, index) => (
                      <InputOTPSlot
                        className="h-12 w-auto flex-1 text-lg"
                        key={index}
                        index={index}
                      />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
                {error && (
                  <FieldError id={id + "-error"} className="text-neon-yellow">
                    Code does not match. Try the demo code above.
                  </FieldError>
                )}
              </Field>
              <Button
                type="submit"
                className="mt-4 w-full"
                variant="primary"
                disabled={code.length !== 6}
              >
                Pair device
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
