import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/ui/carousel";
export function Preview() {
  return (
    <Carousel aria-label="Resource metrics" className="w-[22rem] max-w-full px-12">
      <CarouselContent>
        {["CPU", "Memory", "Storage"].map((label) => (
          <CarouselItem key={label}>
            <div className="rounded-[12px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] p-8 text-center font-mono text-sm">
              {label}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-0" />
      <CarouselNext className="right-0" />
    </Carousel>
  );
}
export const usage = `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/neoncite/carousel";

export function Demo() {
  return (
    <Carousel aria-label="Resource metrics" className="w-[22rem] max-w-full px-12">
      <CarouselContent>
        {["CPU", "Memory", "Storage"].map((label) => (
          <CarouselItem key={label}>
            <div className="rounded-[12px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] p-8 text-center font-mono text-sm">
              {label}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-0" />
      <CarouselNext className="right-0" />
    </Carousel>
  );
}
`;
