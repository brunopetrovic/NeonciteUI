import { useState } from "react";
import { Questionnaire } from "@/registry/ui/questionnaire";
export function Preview() {
  const [done, setDone] = useState(false);
  return done ? (
    <button onClick={() => setDone(false)}>Start again</button>
  ) : (
    <Questionnaire
      questions={[
        {
          id: "plan",
          label: "Choose an environment",
          type: "single",
          options: ["Preview", "Production"],
        },
        { id: "note", label: "Add a note", type: "text", optional: true },
      ]}
      onComplete={() => setDone(true)}
    />
  );
}
export const usage = `import { useState } from "react";
import { Questionnaire } from "@/components/neoncite/questionnaire";
export function Demo() {
  const [done, setDone] = useState(false);
  return done ? (
    <button onClick={() => setDone(false)}>Start again</button>
  ) : (
    <Questionnaire
      questions={[
        {
          id: "plan",
          label: "Choose an environment",
          type: "single",
          options: ["Preview", "Production"],
        },
        { id: "note", label: "Add a note", type: "text", optional: true },
      ]}
      onComplete={() => setDone(true)}
    />
  );
}
`;
