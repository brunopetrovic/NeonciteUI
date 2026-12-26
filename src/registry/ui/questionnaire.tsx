"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/ui/button";

export type Question = { id: string; label: string; optional?: boolean } & (
  { type: "text" } | { type: "single" | "multiple"; options: readonly string[] }
);
export type QuestionnaireAnswers = Record<string, string[]>;
export function Questionnaire({
  questions,
  initialAnswers = {},
  onComplete,
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<"form">, "onSubmit"> & {
  questions: readonly Question[];
  initialAnswers?: QuestionnaireAnswers;
  onComplete: (answers: QuestionnaireAnswers) => void;
}) {
  const [answers, setAnswers] = React.useState(initialAnswers);
  const [index, setIndex] = React.useState(0);
  const heading = React.useRef<HTMLLegendElement>(null);
  const id = React.useId();
  const step = Math.min(index, questions.length - 1);
  const question = questions[step];
  const moved = React.useRef(false);
  React.useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);
  if (!question) return null;
  const { label, id: key, optional } = question;
  const selected = answers[key] ?? [];
  const valid = selected.some((value) => value.trim());
  function move(to: number) {
    moved.current = true;
    setIndex(to);
  }
  function advance(skip = false) {
    const next = { ...answers };
    if (skip || !valid) {
      if (!optional) return;
      delete next[key];
    }
    setAnswers(next);
    if (step === questions.length - 1) onComplete(next);
    else move(step + 1);
  }
  return (
    <form
      className={cn(
        "grid w-full max-w-sm gap-4 rounded-2xl border border-hairline bg-surface-1 p-4 text-sm",
        className,
      )}
      onSubmit={(event) => {
        event.preventDefault();
        advance();
      }}
      {...props}
    >
      <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
        <progress
          className="h-1 w-full accent-primary"
          aria-label="Progress"
          value={step + 1}
          max={questions.length}
        />
        {step + 1}/{questions.length}
      </div>
      <fieldset key={key} className="grid gap-2">
        <legend ref={heading} tabIndex={-1} className="mb-3 font-medium outline-none">
          {label}
          {optional && " (optional)"}
        </legend>
        {question.type === "text" ? (
          <textarea
            className="rounded-lg border border-hairline bg-surface-0 p-3 focus-visible:outline-ring"
            aria-label={label}
            required={!optional}
            value={selected[0] ?? ""}
            onChange={(e) => setAnswers({ ...answers, [key]: [e.target.value] })}
          />
        ) : (
          question.options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-hairline bg-surface-2 p-3 has-checked:border-primary/60 has-focus-visible:ring-2 has-focus-visible:ring-ring"
            >
              <input
                name={id}
                className="accent-primary"
                type={question.type === "multiple" ? "checkbox" : "radio"}
                checked={selected.includes(option)}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    [key]:
                      question.type === "single"
                        ? [option]
                        : e.target.checked
                          ? [...selected, option]
                          : selected.filter((v) => v !== option),
                  })
                }
              />
              {option}
            </label>
          ))
        )}
      </fieldset>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" type="button" disabled={!step} onClick={() => move(step - 1)}>
          Back
        </Button>
        {optional && (
          <Button size="sm" variant="ghost" type="button" onClick={() => advance(true)}>
            Skip
          </Button>
        )}
        <Button size="sm" type="submit" className="ms-auto" variant="primary" disabled={!valid}>
          {step === questions.length - 1 ? "Finish" : "Next"}
        </Button>
      </div>
    </form>
  );
}
