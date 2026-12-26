"use client";
import { useId, useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/registry/ui/input-otp";
const sample = "482916";
export function CodeVerification() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "error" | "verified">("idle");
  const hint = useId();
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 mx-auto max-w-md text-center">
        <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan">
          {state === "verified" ? <ShieldCheck size={30} /> : <KeyRound size={30} />}
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Authentication demo
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">Verify a code</h2>
        <p id={hint} className="text-sm text-muted-foreground my-4">
          Enter the sample code <strong className="font-mono text-foreground">{sample}</strong>.
          This local exercise does not sign you in.
        </p>
        <form
          className="grid justify-items-center gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            setState(value === sample ? "verified" : "error");
          }}
        >
          <InputOTP
            maxLength={6}
            value={value}
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            aria-label="Sample verification code"
            aria-invalid={state === "error"}
            aria-describedby={hint}
            onChange={(next) => {
              setState("idle");
              setValue(next);
            }}
          >
            <InputOTPGroup>
              {Array.from({ length: 6 }, (_, i) => (
                <InputOTPSlot key={i} index={i} className="w-8 @sm:w-10" />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <p role="status" className="min-h-5">
            {state === "error"
              ? "Code does not match. Try again."
              : state === "verified"
                ? "Sample code verified."
                : "Six digits required"}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setValue("");
                setState("idle");
              }}
            >
              Clear
            </Button>
            <Button
              type="submit"
              variant="neon"
              disabled={value.length !== 6 || state === "verified"}
            >
              Verify
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
