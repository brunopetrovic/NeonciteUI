const ORIGIN = "https://neoncite-ui.thorus.workers.dev";

// Keep search filters, theme edits and preview hostnames out of public share links.
export function pageHead(
  pathname: string,
  title: string,
  description: string,
  card: "home" | "components" | "blocks" | "motion" | "docs" | "themes",
) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const url = ORIGIN + path;
  const block = card === "blocks" && path.startsWith("/blocks/");
  const image = block
    ? ORIGIN + "/previews/" + path.slice(8) + ".jpg"
    : ORIGIN + "/share/" + card + ".jpg";
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Neoncite/UI" },
      { property: "og:image", content: image },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: block ? "640" : "1200" },
      { property: "og:image:height", content: block ? "400" : "630" },
      { property: "og:image:alt", content: title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: title },
    ],
  };
}
