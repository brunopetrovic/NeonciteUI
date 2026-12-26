import { useEffect, useState } from "react";
import { Countdown } from "@/registry/ui/countdown";

export function Preview() {
  const [target, setTarget] = useState<number>();
  useEffect(() => setTarget(Date.now() + 93571000), []);
  return target ? <Countdown label="Launch in" target={target} /> : null;
}

export const usage = `
import { useEffect, useState } from "react";
import { Countdown } from "@/components/neoncite/countdown";

export function Demo() {
  const [target, setTarget] = useState<number>();
  useEffect(() => setTarget(Date.now() + 93571000), []);
  return target ? <Countdown label="Launch in" target={target} /> : null;
}
`;
