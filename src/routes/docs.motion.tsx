import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { MotionLab } from "@/components/docs/MotionLab";

export const Route = createFileRoute("/docs/motion")({
  head: ({ match }) =>
    pageHead(
      match.pathname,
      "Motion Lab — Neoncite/UI",
      "Tune Neoncite motion recipes, inspect CSS and React source, and copy reduced-motion-aware interaction contracts.",
      "motion",
    ),
  component: MotionLabPage,
});

function MotionLabPage() {
  return <MotionLab />;
}
