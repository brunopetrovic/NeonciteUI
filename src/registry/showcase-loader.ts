import * as React from "react";

type Showcase = {
  usage: string;
  Preview: React.ComponentType & {
    variations?: { name: string; preview: React.ReactNode; usage: string }[];
  };
};
const modules = import.meta.glob<Showcase>("./showcases/*.tsx");
export function useComponentShowcase(slug: string) {
  const [result, setResult] = React.useState<{ slug: string; showcase?: Showcase }>();
  React.useEffect(() => {
    const load = modules[`./showcases/${slug}.tsx`];
    if (!load) return;
    let active = true;
    load().then(
      (showcase) => {
        if (active) setResult({ slug, showcase });
      },
      () => {
        if (active) setResult({ slug });
      },
    );
    return () => {
      active = false;
    };
  }, [slug]);
  return result?.slug === slug ? result.showcase : null;
}
