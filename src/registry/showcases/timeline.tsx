import { Timeline } from "@/registry/ui/timeline";
export function Preview() {
  return (
    <div
      role="region"
      aria-label="Release history"
      tabIndex={0}
      className="w-full max-w-sm max-h-60 overflow-y-auto pe-3 rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
    >
      <Timeline
        progressive
        items={[
          {
            title: "Build started",
            time: "14:22",
            description: "Checking out the release branch.",
          },
          { title: "Tests passed", time: "14:23", description: "All checks passed in Chromium." },
          {
            title: "Bundle ready",
            time: "14:24",
            description: "Generated the component registry.",
          },
          {
            title: "Preview online",
            time: "14:25",
            description: "Verified the preview on mobile.",
          },
          { title: "Release approved", time: "14:32", description: "Ready for production." },
          { title: "Deployed", time: "14:33", description: "Health checks passed." },
        ]}
      />
    </div>
  );
}
export const usage = `import { Timeline } from "@/components/neoncite/timeline";

export function Demo() {
  return (
    <div role="region" aria-label="Release history" tabIndex={0} className="w-full max-w-sm max-h-60 overflow-y-auto pe-3 rounded-lg focus-visible:outline-2 focus-visible:outline-ring">
      <Timeline
        progressive
        items={[
          { title: "Build started", time: "14:22", description: "Checking out the release branch." },
          { title: "Tests passed", time: "14:23", description: "All checks passed in Chromium." },
          { title: "Bundle ready", time: "14:24", description: "Generated the component registry." },
          { title: "Preview online", time: "14:25", description: "Verified the preview on mobile." },
          { title: "Release approved", time: "14:32", description: "Ready for production." },
          { title: "Deployed", time: "14:33", description: "Health checks passed." },
        ]}
      />
    </div>
  );
}
`;
