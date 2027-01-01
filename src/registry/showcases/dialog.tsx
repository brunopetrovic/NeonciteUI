import { useState } from "react";
import { Button } from "@/registry/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/ui/dialog";

export function Preview() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) setConfirmed(false);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="neon">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Initiate sequence?</DialogTitle>
          <DialogDescription>Simulate a cluster restart in this demo.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="primary" onClick={() => setConfirmed(true)}>
              Confirm
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
      <p role="status" className="text-center text-sm text-muted-foreground">
        {confirmed && "Demo restart confirmed."}
      </p>
    </Dialog>
  );
}

export const usage = `import { useState } from "react";
import { Button } from "@/components/neoncite/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/neoncite/dialog";

export function Demo() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) setConfirmed(false);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="neon">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Initiate sequence?</DialogTitle>
          <DialogDescription>Simulate a cluster restart in this demo.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="primary" onClick={() => setConfirmed(true)}>
              Confirm
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
      <p role="status" className="text-center text-sm text-muted-foreground">
        {confirmed && "Demo restart confirmed."}
      </p>
    </Dialog>
  );
}
`;
