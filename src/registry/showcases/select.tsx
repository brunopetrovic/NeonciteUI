import { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";

export const usage = `import { useId } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/neoncite/select"

export function Demo() {
  const id = useId()
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm">Region</label>
      <Select>
        <SelectTrigger id={id} className="w-[220px]">
          <SelectValue placeholder="Select region" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="us-east-1">us-east-1</SelectItem>
          <SelectItem value="eu-west-1">eu-west-1</SelectItem>
          <SelectItem value="ap-south-1">ap-south-1</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`;

export function Preview() {
  const id = useId();
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm">
        Region
      </label>
      <Select>
        <SelectTrigger id={id} className="w-[220px]">
          <SelectValue placeholder="Select region" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="us-east-1">us-east-1</SelectItem>
          <SelectItem value="eu-west-1">eu-west-1</SelectItem>
          <SelectItem value="ap-south-1">ap-south-1</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
