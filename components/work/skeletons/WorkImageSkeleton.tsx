// Keep loaded images and their placeholders the same size at every breakpoint.
export const workImageFrameClassName =
  "relative aspect-[3/4] w-[300px] shrink-0 overflow-hidden rounded-sm md:aspect-video md:w-[480px] lg:w-[600px] xl:w-[700px] 2xl:w-[780px]";

export function WorkImageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-foreground/10 motion-safe:animate-pulse"
    />
  );
}
