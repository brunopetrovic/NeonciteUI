import { CustomDownload } from "./CustomDownload";
import { useState, useDeferredValue, useEffect, type ComponentType } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { CodeBlock } from "./CodeBlock";

type Value = string | number | boolean;
type Field = {
  label: string;
  initial: Value;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
};
type Lab = { Demo: ComponentType<{ __live: Value[] }>; fields: Field[]; template: string };
// The build plugin compiles the trusted TSX in each usage example. The
// preview receives values through React props, never executable strings.
const modules = import.meta.glob<Lab>("../../registry/showcases/*.tsx", { query: "?playground" });

export type CustomExample = { values: Value[]; code: string };
type Props = { slug: string; custom?: CustomExample; save: (next: CustomExample) => void };
export function Playground(props: Props) {
  const { slug } = props;
  const [lab, setLab] = useState<Lab | null>();
  useEffect(() => {
    let active = true;
    const load = modules["../../registry/showcases/" + slug + ".tsx"];
    if (!load) {
      setLab(null);
      return;
    }
    load().then(
      (mod) => {
        if (active) setLab(mod);
      },
      () => {
        if (active) setLab(null);
      },
    );
    return () => {
      active = false;
    };
  }, [slug]);
  if (lab === null)
    return (
      <p role="alert" className="p-6">
        Unable to load controls.{" "}
        <button className="underline" onClick={() => location.reload()}>
          Reload
        </button>
      </p>
    );
  if (!lab)
    return (
      <p role="status" className="grid min-h-64 place-items-center text-sm text-muted-foreground">
        Loading playground…
      </p>
    );
  return <Editor lab={lab} {...props} />;
}

function Editor({ lab: { fields, Demo, template }, slug, custom, save }: Props & { lab: Lab }) {
  const defaults = fields.map((f) => f.initial);
  const values = custom?.values ?? defaults;
  function generate(settings: Value[]) {
    return template.replace(/__live\[(\d+)\]/g, (_, index) =>
      JSON.stringify(settings[Number(index)]),
    );
  }
  function setValues(next: Value[]) {
    save({ values: next, code: generate(next) });
  }
  const [revision, setRevision] = useState(0);
  function update(i: number, v: Value) {
    setValues(values.map((value, index) => (index === i ? v : value)));
    // Reapply uncontrolled defaults and restart one-shot animations.
    setRevision((r) => r + 1);
  }
  const code = custom?.code ?? generate(defaults);
  const deferred = useDeferredValue(code);
  return (
    <div>
      <div className="grid md:grid-cols-[minmax(0,1fr)_270px]">
        <div
          data-preview-container
          className="grid min-h-60 min-w-0 items-center overflow-auto bg-grid p-5 md:p-8"
        >
          <div className="mx-auto max-w-full min-w-0">
            <Demo key={revision} __live={values} />
          </div>
        </div>
        <section
          aria-label="Live properties"
          className="min-w-0 space-y-4 border-t border-hairline bg-surface-1 p-5 md:border-s md:border-t-0"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-medium">
              <SlidersHorizontal aria-hidden size={15} className="text-neon-cyan" />
              Properties
            </h3>
            <button
              type="button"
              className="flex items-center gap-1 py-1 text-xs text-zinc-400 hover:text-white"
              onClick={() => {
                setValues(defaults);
                setRevision((r) => r + 1);
              }}
            >
              <RotateCcw size={12} aria-hidden />
              Reset
            </button>
          </div>
          {fields.map((field, i) => (
            <FieldInput key={i} field={field} value={values[i]} change={(v) => update(i, v)} />
          ))}
          <CustomDownload slug={slug} code={code} />
        </section>
      </div>
      <CodeBlock
        filename={slug + "-custom.tsx"}
        language="tsx"
        code={deferred}
        className="rounded-none border-0 border-t shadow-none [&_pre]:max-h-80"
      />
    </div>
  );
}
const inputClass =
  "mt-1.5 block min-h-9 w-full rounded-lg border border-hairline bg-black px-2.5 py-2 text-sm text-foreground [color-scheme:dark]";
function FieldInput({
  field,
  value,
  change,
}: {
  field: Field;
  value: Value;
  change: (v: Value) => void;
}) {
  const { label, options, min, max, step } = field;
  const title = label.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
  if (typeof value === "boolean")
    return (
      <label className="flex cursor-pointer items-center justify-between gap-2 text-[13px] text-zinc-300">
        {title}
        <input
          type="checkbox"
          className="size-4 accent-primary"
          checked={value}
          onChange={(e) => change(e.target.checked)}
        />
      </label>
    );
  return (
    <label className="block text-xs text-zinc-300">
      {title}
      {options ? (
        <select className={inputClass} value={value} onChange={(e) => change(e.target.value)}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o || "Default"}
            </option>
          ))}
        </select>
      ) : typeof value === "number" ? (
        <>
          <span aria-hidden className="float-end font-mono text-neon-cyan">
            {value}
          </span>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            className="mt-2 block h-5 w-full accent-primary"
            value={value}
            onChange={(e) => change(e.target.valueAsNumber)}
          />
        </>
      ) : String(field.initial).includes("\n") ? (
        <textarea
          className={inputClass}
          rows={3}
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      ) : (
        <input
          type="text"
          maxLength={180}
          className={inputClass}
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      )}
    </label>
  );
}
