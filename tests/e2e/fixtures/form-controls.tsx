import { useState } from "react";
import { createRoot } from "react-dom/client";
import { DatePicker } from "@/registry/ui/date-picker";
import { FileUpload } from "@/registry/ui/file-upload";
import { NumberField } from "@/registry/ui/number-field";

export function Controls() {
  const [files, setFiles] = useState<File[]>([]);
  const [controlled, setControlled] = useState(0.2);
  const [changes, setChanges] = useState<number[]>([]);
  const record = (value: number) => setChanges((prev) => [...prev, value]);
  return (
    <>
      <form>
        <FileUpload name="attachment" required accept=".csv" onFilesChange={setFiles} />
        <FileUpload
          name="images"
          label="Images"
          multiple
          accept="image/*,text/plain"
          onFilesChange={setFiles}
        />
        <FileUpload name="locked" label="Locked" disabled onFilesChange={setFiles} />
        <button type="reset">Reset</button>
        <output id="files">{files.map((file) => file.name).join(", ")}</output>
      </form>
      <NumberField aria-label="Read only" readOnly defaultValue={5} onValueChange={record} />
      <NumberField aria-label="Disabled" disabled defaultValue={6} onValueChange={record} />
      <NumberField aria-label="Bounded" min="1" max="3" defaultValue={3} onValueChange={record} />
      <NumberField aria-label="Uncontrolled" step={0.1} defaultValue={0.2} onValueChange={record} />
      <NumberField
        aria-label="Controlled"
        min={0.1}
        max={0.3}
        step="0.1"
        value={controlled}
        onValueChange={(next) => {
          setControlled(next);
          record(next);
        }}
      />
      <output id="changes">{changes.join(", ")}</output>
      <DatePicker fromDate={new Date(2026, 6, 12, 12)} toDate={new Date(2026, 6, 25)} />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Controls />);
