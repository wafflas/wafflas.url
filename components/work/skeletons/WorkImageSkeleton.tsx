import type { WorkImageData } from "@/components/work/workItems";

// Match the screenshot's proportions in both the carousel and its skeleton.
export function getWorkImageFrame({ width, height }: WorkImageData) {
  const portrait = height > width;
  return {
    className: `relative max-w-[calc(100vw-2rem)] shrink-0 self-start overflow-hidden rounded-sm ${portrait ? "w-24 md:w-32 lg:w-36 xl:w-44 2xl:w-48" : "w-[300px] md:w-[480px] lg:w-[600px] xl:w-[700px] 2xl:w-[780px]"}`,
    style: { aspectRatio: width / height },
    sizes: portrait
      ? "(min-width: 1536px) 192px, (min-width: 1280px) 176px, (min-width: 1024px) 144px, (min-width: 768px) 128px, 96px"
      : "(min-width: 1536px) 780px, (min-width: 1280px) 700px, (min-width: 1024px) 600px, (min-width: 768px) 480px, 300px",
  };
}

export function WorkImageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-foreground/10 motion-safe:animate-pulse"
    />
  );
}
