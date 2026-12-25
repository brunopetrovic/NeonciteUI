"use client";
import * as React from "react";
import { ChevronRight, Folder, FolderOpen } from "lucide-react";
import { cn } from "../lib/utils";

export interface TreeNode {
  id: string;
  label: React.ReactNode;
  children?: TreeNode[];
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TreeViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  nodes: TreeNode[];
  selectedId?: string;
  defaultExpanded?: string[];
  onSelect?: (node: TreeNode) => void;
}

interface TreeRow {
  node: TreeNode;
  parent?: TreeRow;
  level: number;
  position: number;
  size: number;
}

export function TreeView({
  nodes,
  selectedId,
  defaultExpanded = [],
  onSelect,
  className,
  ...props
}: TreeViewProps) {
  const [expanded, setExpanded] = React.useState(() => new Set(defaultExpanded));
  const [focusedId, setFocusedId] = React.useState<string>();
  const [selected, setSelected] = React.useState<string>();
  const elements = React.useRef(new Map<string, HTMLDivElement>());
  const rows: TreeRow[] = [];
  function visit(siblings: TreeNode[], parent?: TreeRow) {
    siblings.forEach((node, index) => {
      const row = {
        node,
        parent,
        level: (parent?.level ?? 0) + 1,
        position: index + 1,
        size: siblings.length,
      };
      rows.push(row);
      if (node.children && expanded.has(node.id)) visit(node.children, row);
    });
  }
  visit(nodes);

  const enabled = rows.filter(({ node }) => !node.disabled);
  const selection = selectedId ?? selected;
  const active =
    enabled.find(({ node }) => node.id === focusedId) ??
    enabled.find(({ node }) => node.id === selection) ??
    enabled[0];

  function toggle(node: TreeNode) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(node.id)) next.delete(node.id);
      else next.add(node.id);
      return next;
    });
  }

  function activate(node: TreeNode) {
    if (node.disabled) return;
    // Focus the folder before removing a previously focused child.
    elements.current.get(node.id)?.focus();
    if (node.children?.length) toggle(node);
    if (selectedId === undefined) setSelected(node.id);
    onSelect?.(node);
  }

  function navigate(event: React.KeyboardEvent, row: TreeRow) {
    const { node } = row;
    if (node.disabled) return;
    let target: TreeRow | undefined;
    switch (event.key) {
      case "Home":
        target = enabled[0];
        break;
      case "End":
        target = enabled.at(-1);
        break;
      case "ArrowUp":
        target = enabled[enabled.indexOf(row) - 1];
        break;
      case "ArrowDown":
        target = enabled[enabled.indexOf(row) + 1];
        break;
      case "ArrowRight":
        if (node.children?.length && !expanded.has(node.id)) toggle(node);
        else target = enabled.find((child) => child.parent === row);
        break;
      case "ArrowLeft":
        if (node.children?.length && expanded.has(node.id)) toggle(node);
        else {
          target = row.parent;
          while (target?.node.disabled) target = target.parent;
        }
        break;
      case "Enter":
      case " ":
        activate(node);
        break;
      default:
        return;
    }
    event.preventDefault();
    if (target) elements.current.get(target.node.id)?.focus();
  }

  return (
    <div role="tree" aria-label="Tree" className={cn("font-mono", className)} {...props}>
      {rows.map((row) => {
        const { node } = row;
        const open = expanded.has(node.id);
        const hasChildren = Boolean(node.children?.length);
        return (
          <div
            key={node.id}
            ref={(element) => {
              if (element) elements.current.set(node.id, element);
              else elements.current.delete(node.id);
            }}
            role="treeitem"
            aria-level={row.level}
            aria-posinset={row.position}
            aria-setsize={row.size}
            aria-expanded={hasChildren ? open : undefined}
            aria-selected={node.id === selection}
            aria-disabled={node.disabled}
            tabIndex={node.disabled ? undefined : active === row ? 0 : -1}
            onFocus={() => setFocusedId(node.id)}
            onKeyDown={(event) => navigate(event, row)}
            onClick={() => activate(node)}
            className={cn(
              "flex h-8 w-full cursor-pointer items-center gap-1.5 rounded-[8px] pe-2 text-start text-[12px] text-muted-foreground motion-safe:transition-colors hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] aria-disabled:cursor-not-allowed aria-disabled:opacity-40",
              node.id === selection && "bg-[color:var(--primary)]/10 text-[color:var(--primary)]",
            )}
            style={{ paddingInlineStart: `${8 + (row.level - 1) * 16}px` }}
          >
            <ChevronRight
              aria-hidden="true"
              className={cn(
                "h-3.5 w-3.5 shrink-0 motion-safe:transition-transform",
                open ? "rotate-90" : "rtl:rotate-180",
                !hasChildren && "opacity-0",
              )}
            />
            {node.icon ??
              (hasChildren ? (
                open ? (
                  <FolderOpen className="h-3.5 w-3.5 text-[color:var(--neon-cyan)]" />
                ) : (
                  <Folder className="h-3.5 w-3.5 text-[color:var(--neon-cyan)]" />
                )
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              ))}
            <span className="truncate">{node.label}</span>
          </div>
        );
      })}
    </div>
  );
}
