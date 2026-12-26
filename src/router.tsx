import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  let sharedTitle = "";
  const router = createRouter({
    routeTree,

    scrollRestoration: true,
    // Snapshot only real route changes. Filter edits and in-page links stay instant.
    defaultViewTransition: typeof window !== "undefined" &&
      window.CSS?.supports?.("selector(:active-view-transition-type(route))") && {
        types: ({ fromLocation, toLocation, pathChanged }) => {
          if (
            !fromLocation ||
            !pathChanged ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return false;
          // Name just one matching catalog title for either direction of travel.
          // Otherwise the browser captures a separate texture for every item.
          const style = document.documentElement.style;
          if (sharedTitle) {
            style.removeProperty(sharedTitle);
            sharedTitle = "";
          }
          const detail = /^\/(component|block)s\/([a-z0-9-]+)\/?$/;
          const entering = detail.exec(toLocation.pathname);
          const match = entering ?? detail.exec(fromLocation.pathname);
          const other = (entering ? fromLocation.pathname : toLocation.pathname).replace(/\/$/, "");
          if (
            match &&
            (other === "/" + match[1] + "s" || other === "/docs/motion" || other === "")
          ) {
            const name = match[1] + "-" + match[2];
            sharedTitle = "--vt-" + name;
            style.setProperty(sharedTitle, name);
            return ["route", entering ? "detail" : "catalog"];
          }
          return ["route"];
        },
      },
    defaultPreloadStaleTime: 0,
  });

  return router;
};
