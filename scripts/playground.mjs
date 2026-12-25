import path from "node:path";
import ts from "typescript";
import { controls } from "./playground-controls.mjs";

export function readUsage(file, source) {
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest);
  const usage = tree.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations])
    .find((decl) => ts.isIdentifier(decl.name) && decl.name.text === "usage")?.initializer;
  if (!usage || !ts.isStringLiteralLike(usage) || !usage.text.trim())
    throw new Error(`${file} must export a complete usage example as a string literal`);
  return usage.text;
}

// Build two views of one *trusted* example. Only component props are dynamic.
// No TypeScript compiler or execution of user-supplied code in the browser.
export function playground(slug, usage) {
  const spec = controls[slug];
  if (!spec) throw new Error("Missing controls for " + slug);
  const source = ts.createSourceFile(slug + ".tsx", usage, ts.ScriptTarget.Latest, true);
  const tags = new Map();
  const literals = new Map();
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const name = node.tagName.getText();
      if (!tags.has(name)) tags.set(name, node);
    }
    if (
      (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) &&
      !ts.isJsxAttribute(node.parent) &&
      !literals.has(node.text)
    )
      literals.set(node.text, node);
    ts.forEachChild(node, visit);
  }
  visit(source);
  const fields = [],
    edits = [];
  const fail = (msg) => {
    throw new Error(slug + ": " + msg);
  };
  for (const [name, attrs] of Object.entries(spec)) {
    const tag = tags.get(name);
    if (!tag && name !== "$literal") fail("missing " + name);
    let insert = "";
    for (const [key, value] of Object.entries(attrs)) {
      const id = fields.length;
      const label = key === "$text" ? name + " text" : key;
      const config = Array.isArray(value)
        ? { options: value, initial: value[0] }
        : typeof value === "number"
          ? { initial: value, min: 1, max: Math.ceil(value * 1.5), step: 1 }
          : typeof value === "object"
            ? value
            : { initial: value };
      fields.push({ label, ...config });
      const expr = `__live[${id}]`;
      if (name === "$literal") {
        const node = literals.get(String(value));
        if (!node) fail("missing literal " + value);
        edits.push([node.getStart(), node.end, expr]);
      } else if (key === "$text") {
        const text = tag.parent.children?.find((n) => ts.isJsxText(n) && n.text.trim());
        if (!text) fail("missing " + name + " text");
        edits.push([text.getStart(), text.end, "{" + expr + "}"]);
      } else {
        const attr = tag.attributes.properties.find(
          (a) => ts.isJsxAttribute(a) && a.name.getText() === key,
        );
        const binding = key + "={" + expr + "}";
        if (attr) edits.push([attr.getStart(), attr.end, binding]);
        else insert += " " + binding;
      }
    }
    if (insert) edits.push([tag.tagName.end, tag.tagName.end, insert]);
  }
  let template = usage;
  for (const [start, end, edit] of edits.sort((a, b) => b[0] - a[0]))
    template = template.slice(0, start) + edit + template.slice(end);
  if (!template.includes("function Demo()") || !fields.length)
    fail("expected Demo() and at least one control");
  const runtime = template
    .replaceAll("@/components/neoncite/", "@/registry/ui/")
    .replace("function Demo()", "function Demo({__live})");
  return { fields, template, runtime };
}

export const playgroundPlugin = {
  name: "neoncite-playground",
  enforce: "pre",
  transform(code, id) {
    const [file, query] = id.split("?");
    if (!query?.split("&").includes("playground") || !file.endsWith(".tsx")) return;
    const slug = path.basename(file, ".tsx");
    const { fields, template, runtime } = playground(slug, readUsage(file, code));
    return {
      code:
        runtime +
        "\nexport const fields=" +
        JSON.stringify(fields) +
        ";\nexport const template=" +
        JSON.stringify(template) +
        ";",
      map: null,
    };
  },
};
