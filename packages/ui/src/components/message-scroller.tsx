"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDown } from "lucide-react";

export interface MessageScrollerHandle {
  jumpToLatest: () => void;
  jumpToMessage: (id: string) => void;
}
type Props = React.ComponentPropsWithoutRef<"div"> & {
  initialPosition?: "start" | "end";
  onLoadEarlier?: () => Promise<void>;
};
export const MessageScroller = React.forwardRef<MessageScrollerHandle, Props>(
  ({ children, initialPosition = "end", onLoadEarlier, className, onScroll, ...props }, ref) => {
    const box = React.useRef<HTMLDivElement>(null);
    const content = React.useRef<HTMLDivElement>(null);
    const follow = React.useRef(initialPosition === "end");
    const [pinned, setPinned] = React.useState(follow.current);
    const [loading, setLoading] = React.useState(false);
    const [failed, setFailed] = React.useState(false);
    const anchor = React.useRef<{ height: number; top: number } | null>(null);
    function track(el: HTMLElement) {
      follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 16;
      setPinned(follow.current);
    }
    const jumpToLatest = React.useCallback(() => {
      const el = box.current;
      if (!el) return;
      el.scrollTop = el.scrollHeight;
      track(el);
    }, []);
    React.useImperativeHandle(
      ref,
      () => ({
        jumpToLatest,
        jumpToMessage(id) {
          const el = box.current;
          const message = document.getElementById(id);
          if (!el || !message || !el.contains(message)) return;
          el.scrollTop += message.getBoundingClientRect().top - el.getBoundingClientRect().top;
          track(el);
        },
      }),
      [jumpToLatest],
    );
    React.useEffect(() => {
      const el = box.current;
      if (!el || !content.current) return;
      function resize() {
        if (!el || anchor.current) return;
        if (follow.current) jumpToLatest();
        else if (el.scrollHeight <= el.clientHeight) setPinned(true);
      }
      resize();
      if (typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(resize);
      observer.observe(content.current);
      observer.observe(el);
      return () => observer.disconnect();
    }, [jumpToLatest]);
    React.useEffect(() => {
      const el = box.current;
      const old = anchor.current;
      if (loading || !old || !el) return;
      el.scrollTop = old.top + el.scrollHeight - old.height;
      anchor.current = null;
      track(el);
    }, [loading]);
    async function earlier() {
      const el = box.current;
      if (!onLoadEarlier || !el || anchor.current) return;
      anchor.current = { height: el.scrollHeight, top: el.scrollTop };
      setFailed(false);
      setLoading(true);
      try {
        await onLoadEarlier();
      } catch {
        setFailed(true);
      } finally {
        setLoading(false);
      }
    }
    return (
      <div className="relative min-w-0">
        <div
          role="log"
          aria-label="Conversation"
          aria-live="polite"
          tabIndex={0}
          className={cn(
            "h-64 overflow-y-auto overscroll-contain rounded-xl border border-hairline bg-surface-1 p-4 [overflow-anchor:none] focus-visible:outline-ring",
            className,
          )}
          onScroll={(e) => {
            track(e.currentTarget);
            onScroll?.(e);
          }}
          ref={box}
          {...props}
        >
          {onLoadEarlier && (
            <button
              type="button"
              disabled={loading}
              onClick={earlier}
              className="mx-auto mb-3 block text-xs text-neon-cyan"
            >
              {loading ? "Loading…" : failed ? "Retry earlier messages" : "Load earlier messages"}
            </button>
          )}
          <div ref={content} className="grid gap-3">
            {children}
          </div>
        </div>
        {!pinned && (
          <button
            type="button"
            onClick={() => {
              jumpToLatest();
              box.current?.focus({ preventScroll: true });
            }}
            className="absolute bottom-3 start-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-hairline bg-surface-3 px-3 py-1 text-xs shadow-lg rtl:translate-x-1/2"
          >
            Latest <ArrowDown size={14} />
          </button>
        )}
      </div>
    );
  },
);
MessageScroller.displayName = "MessageScroller";
