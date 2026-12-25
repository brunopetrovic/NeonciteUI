import type { MotionRecipe } from "./motion-recipes";

// Keep the exported demos self-contained. React drives interaction and
// accessibility state while the CSS sampled by the lab drives every pose.
const press = `
  const [held, setHeld] = useState(false);
  const [run, setRun] = useState(0);
  function release() {
    if (!held) return;
    setHeld(false);
    setRun(value => value + 1);
  }
  return (
    <button type="button" data-held={held || undefined}
      onPointerDown={e => { if (e.isPrimary && e.button === 0) setHeld(true); }}
      onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onBlur={release}
      onKeyDown={e => { if (e.key === " " || e.key === "Enter") setHeld(true); }}
      onKeyUp={e => { if (e.key === " " || e.key === "Enter") release(); }}
      style={{ background: "transparent", padding: 0, border: 0, cursor: "pointer", outlineOffset: 6 }}
    >
      <style>{css}</style>
      <span key={run} className="#NAME"
        style={{ display: "inline-block", pointerEvents: "none", padding: "14px 26px", borderRadius: 14,
          background: "linear-gradient(175deg, #ff86cc, var(--neon-pink, #ff2a9d) 70%)",
          color: "#1c0010", fontSize: 17, fontWeight: 650,
          boxShadow: "inset 0 1px 1px #fff9, 0 5px 0 #720941, 0 0 74px #ff19954a" }}
      >
        Deploy build
      </span>
    </button>
  );`;

const deploy = `
  const [status, setStatus] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [failNext, setFailNext] = useState(false);
  const task = useRef<AbortController | null>(null);
  useEffect(() => () => task.current?.abort(), []);
  const busy = status === "busy";
  const label = {idle: "Deploy build", busy: "Deploying…", done: "Deployed", error: "Retry build"}[status];

  async function deploy() {
    if (task.current) return;
    const controller = new AbortController();
    task.current = controller;
    setStatus("busy");
    setFailNext(false);
    try {
      // Supply an async action for your app. The standalone demo checks the generated CSS locally.
      if (run) await run(controller.signal);
      else {
        const sheet = await new CSSStyleSheet().replace(css);
        if (!sheet.cssRules.length || failNext) throw new Error("Build check failed");
      }
      if (!controller.signal.aborted) setStatus("done");
    } catch {
      if (!controller.signal.aborted) setStatus("error");
    } finally {
      task.current = null;
    }
  }

  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 12 }}>
      <style>{css}</style>
      {!run && <small>Demo deployment</small>}
      <button type="button" aria-disabled={busy} onClick={deploy}
        style={{ padding: "14px 24px", minWidth: 184, borderRadius: 14, border: 0,
          background: status === "error" ? "var(--neon-yellow, gold)"
            : status === "done" ? "var(--neon-green, lime)" : "var(--neon-pink, hotpink)",
          color: "black", fontWeight: 650, cursor: busy ? "wait" : "pointer" }}
      >
        <span key={status} className="#NAME">{label}</span>
      </button>
      <div role="status" aria-atomic="true">
        {{idle: "", busy: "Deployment in progress", done: "Deployment complete", error: "Deployment failed. Try again."}[status]}
      </div>
      {!run && <label>
        <input type="checkbox" checked={failNext} disabled={busy}
          onChange={event => setFailNext(event.target.checked)} /> Simulate next failure
      </label>}
    </div>
  );`;

const tabs = `
  const id = useId();
  const tabs = ["Overview", "Events", "Logs"];
  const panels = ["All systems online.", "12 regions updated.", "Build completed in 18 seconds."];
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [{ active, previous }, setSelection] = useState({ active: 0, previous: 0 });

  function select(index: number) {
    if (active !== index) setSelection({ active: index, previous: active });
    refs.current[index]?.focus();
  }

  return (
    <div dir="ltr" style={{ maxWidth: 420 }}>
      <style>{css}</style>
      <div role="tablist" aria-label="Operations"
        style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}
      >
        <span key={active} aria-hidden="true" className="#NAME"
          style={{
            position: "absolute", bottom: 0, height: 3, borderRadius: 4,
            background: "var(--neon-cyan, currentColor)", width: 100 / tabs.length + "%",
            left: active * 100 / tabs.length + "%",
            "--travel": (previous - active) * 100 + "%"
          } as CSSProperties}
        />
        {tabs.map((tab, index) => (
          <button key={tab} type="button" role="tab"
            ref={node => { refs.current[index] = node; }}
            id={id + "-tab-" + index}
            aria-controls={id + "-panel-" + index}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={event => {
              const next = new Map([
                ["ArrowLeft", (index - 1 + tabs.length) % tabs.length],
                ["ArrowRight", (index + 1) % tabs.length],
                ["Home", 0], ["End", tabs.length - 1]
              ]).get(event.key);
              if (next === undefined) return;
              event.preventDefault();
              select(next);
            }}
            style={{ border: 0, background: "transparent", color: "inherit", padding: "12px 4px",
              fontWeight: active === index ? 700 : 400, outlineOffset: -3, cursor: "pointer" }}
          >
            {tab}
          </button>
        ))}
      </div>
      {panels.map((content, index) => (
        <div key={index} role="tabpanel" hidden={active !== index}
          id={id + "-panel-" + index} aria-labelledby={id + "-tab-" + index}
          tabIndex={0} style={{ padding: 16 }}
        >
          {content}
        </div>
      ))}
    </div>
  );`;

const toggle = `
  const [enabled, setEnabled] = useState(false);
  const [touched, setTouched] = useState(false);

  return (
    <button type="button" role="switch" aria-checked={enabled}
      onClick={() => { setTouched(true); setEnabled(value => !value); }}
      style={{ display: "inline-flex", alignItems: "center", gap: 12, border: 0,
        padding: 6, background: "transparent", color: "inherit", cursor: "pointer" }}
    >
      <style>{css}</style>
      <span aria-hidden="true" style={{ position: "relative", width: 80, height: 32, borderRadius: 20,
        background: enabled ? "var(--neon-cyan, aqua)" : "silver" }}
      >
        <span key={String(enabled)} className={touched ? "#NAME" : undefined}
          style={{ position: "absolute", top: 4, left: enabled ? 52 : 4,
            width: 24, height: 24, background: "black", borderRadius: "50%",
            "--travel": enabled ? "-48px" : "48px" } as CSSProperties}
        />
      </span>
      Notifications
    </button>
  );`;

function illustration(recipe: MotionRecipe, parts: string[], stagger: number): string {
  const part = (style: string, content: string, index = 0) =>
    `<span aria-hidden="true" className="#NAME" style={{ display: "inline-block", ${style}, animationDelay: "${index * stagger}ms" }}>${content}</span>`;
  const row = (
    elements: string[],
  ) => `<div aria-hidden="true" style={{ display: "flex", gap: 6, alignItems: "end", justifyContent: "center" }}>
          ${elements.join("\n          ")}
        </div>`;
  const panel = 'padding: "16px 22px", borderRadius: 14, border: "1px solid currentColor"';
  const cyan = 'background: "var(--neon-cyan, aqua)", color: "black"';
  const pink = 'background: "var(--neon-pink, hotpink)", color: "black"';
  const mark = 'width: 14, height: 14, borderRadius: "50%"';
  switch (recipe.scene) {
    case "letters":
    case "digits":
      return `<strong style={{ fontSize: "clamp(2rem, 8vw, 3rem)", letterSpacing: "-.05em" }}>
          ${parts.map((p, i) => part("verticalAlign: 'baseline'", "{" + JSON.stringify(p) + "}", i)).join("")}
        </strong>`;
    case "chart":
      return row(
        parts.map((_, i) =>
          part(
            (i % 3 ? cyan : pink) +
              ", width: 12, borderRadius: 4, height: " +
              [32, 56, 40, 72, 48, 88, 68, 92, 76][i % 9],
            "",
            i,
          ),
        ),
      );
    case "loader":
      return row(parts.map((_, i) => part(cyan + ", " + mark, "", i)));
    case "stack":
      return row(
        parts.map((_, i) =>
          part(
            (i === 1 ? pink : cyan) +
              ', width: 54, height: 72, borderRadius: 9, lineHeight: "72px"',
            String(i + 1),
            i,
          ),
        ),
      );
    case "line":
      return `<strong style={{ display: "inline-grid", fontSize: 28, gap: 4 }}>
          In focus
          ${part(pink + ', height: 4, width: "100%"', "")}
        </strong>`;
    case "word":
      return part('fontSize: 42, fontWeight: 800, letterSpacing: "-.06em"', "Motion");
    case "orb":
      return recipe.id === "status-ping"
        ? `<span style={{ display: "inline-block", position: "relative", ${mark}, ${cyan} }}>
          ${part(cyan + ", position: 'absolute', inset: 0, borderRadius: '50%', opacity: 0", "")}
        </span>`
        : part(pink + ", " + mark, "");
    case "cursor":
      return part("fontSize: 32, paddingLeft: 72", "➤");
    case "notice":
      return recipe.id === "input-error"
        ? part(panel + ", " + pink, "Enter a valid email")
        : part(panel + ", " + cyan, "✓ Changes saved");
    case "badge":
      return part(cyan + ', padding: "6px 14px", borderRadius: 24', "● Online");
    case "check":
      return part(cyan + ', fontSize: 38, width: 64, lineHeight: "64px", borderRadius: "50%"', "✓");
    case "tile":
      return part(panel + ", " + pink + ", fontSize: 38", "✦");
    case "page":
      return `<div style={{ display: "grid", gap: 12 }}>
          <small>Workspace / Projects</small>
          ${part(panel, "<strong>Release notes</strong><br />Five updates")}
        </div>`;
    case "menu":
      return part(
        panel + ', textAlign: "left", lineHeight: 2',
        "Duplicate<br />Rename<br />Archive",
      );
    case "drawer":
      return `<div style={{ overflow: "hidden", textAlign: "right" }}>
          ${part(panel + ', minHeight: 90, textAlign: "left"', "<strong>Inspector</strong><br />3 layers")}
        </div>`;
    case "tooltip":
      return part(panel + ", " + cyan, "Copy to clipboard");
    case "panel":
      return part(panel, "<strong>New project</strong><br />Choose a workspace");
    default:
      return part(panel, "Motion");
  }
}

export function reactSource(
  recipe: MotionRecipe,
  css: string,
  name: string,
  stagger: number,
  parts: string[],
  physics: string,
): string {
  let imports = "useState";
  let body: string;
  switch (recipe.scene) {
    case "button":
      body = press;
      break;
    case "deploy":
      imports = "useEffect, useRef, useState";
      body = deploy;
      break;
    case "tabs":
      imports = "useId, useRef, useState, type CSSProperties";
      body = tabs;
      break;
    case "switch":
      imports = "useState, type CSSProperties";
      body = toggle;
      break;
    case "heart":
    case "bell": {
      const heart = recipe.scene === "heart";
      body = `
  const [active, setActive] = useState(false);
  const [run, replay] = useState(0);
  return (
    <button type="button" aria-pressed={active}
      onClick={() => { setActive(value => !value); replay(value => value + 1); }}
      style={{ display: "inline-flex", alignItems: "center", gap: 12, cursor: "pointer",
        border: "1px solid currentColor", borderRadius: 12, padding: 14,
        background: "transparent", color: "inherit" }}
    >
      <style>{css}</style>
      <span key={run} aria-hidden="true" className={run ? "#NAME" : undefined}
        style={{ fontSize: 28, opacity: active ? 1 : 0.65 }}>
        ${heart ? '{active ? "♥" : "♡"}' : '{active ? "🔔" : "🔕"}'}
      </span>
      ${heart ? "Favorite" : "Notifications"}
    </button>
  );`;
      break;
    }
    default: {
      const label =
        recipe.scene === "letters" || recipe.scene === "digits" ? parts.join("") : recipe.title;
      body = `
  const [run, replay] = useState(0);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 18 }}>
      <style>{css}</style>
      <div key={run} role="img" aria-label={${JSON.stringify(label)}}
        style={{ textAlign: "center", padding: 24 }}>
        ${illustration(recipe, parts, stagger)}
      </div>
      <button type="button" onClick={() => replay(count => count + 1)}
        style={{ border: "1px solid currentColor", background: "transparent",
          color: "inherit", cursor: "pointer", padding: "10px 18px", borderRadius: 12 }}>
        Replay ${recipe.title}
      </button>
    </div>
  );`;
    }
  }
  const props =
    recipe.scene === "deploy"
      ? "{ run }: { run?: (signal: AbortSignal) => Promise<void> } = {}"
      : "";
  return `"use client";
import { ${imports} } from "react";

// ${physics}
// The sampled spring runs in CSS, with no animation package.
const css = \`${css}\`;

export function MotionExample(${props}) {${body.replaceAll("#NAME", name)}
}`;
}
