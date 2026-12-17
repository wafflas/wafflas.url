import {
  getWorkImageFrame,
  WorkImageSkeleton,
} from "@/components/work/skeletons/WorkImageSkeleton";
import { workItems } from "@/components/work/workItems";

export function WorkListSkeleton() {
  return (
    <main id="main-content" aria-busy="true" className="pb-5">
      <h1 className="sr-only">Selected work</h1>
      <p role="status" className="sr-only">
        Loading selected work…
      </p>
      <div aria-hidden="true">
        {workItems.map((work) => (
          <div
            key={work.slug}
            className="overflow-hidden border-t border-border"
          >
            <div className="flex flex-col pt-2.5 pb-6 md:flex-row md:items-start md:py-0">
              <div className="mb-6 flex w-full flex-col px-4 motion-safe:animate-pulse md:mb-0 md:w-[33vw] md:shrink-0 md:px-5 md:py-12 md:pt-2.5">
                <div className="mb-4 flex h-4 items-center justify-between">
                  <div className="h-3 w-24 rounded-sm bg-foreground/10" />
                  <div className="h-3 w-10 rounded-sm bg-foreground/10" />
                </div>
                <div className="flex h-9 items-center md:mb-2 md:h-10">
                  <div className="h-7 w-3/4 rounded-sm bg-foreground/10 md:h-8" />
                </div>
                <div className="space-y-2 pt-1 md:max-w-md md:pt-0">
                  <div className="h-3 rounded-sm bg-foreground/10" />
                  <div className="h-3 rounded-sm bg-foreground/10" />
                  <div className="h-3 w-4/5 rounded-sm bg-foreground/10" />
                  <div className="h-3 w-3/5 rounded-sm bg-foreground/10" />
                </div>
                <div className="mt-3 h-4 w-16 rounded-sm bg-foreground/10" />
              </div>
              <div className="w-full min-w-0 overflow-hidden md:flex-1">
                <div className="flex gap-2 px-4 md:py-12 md:pt-2.5 md:pr-5 md:pl-0">
                  {work.images.slice(0, 2).map((image) => {
                    const { className, style } = getWorkImageFrame(image);
                    return (
                      <div key={image.src} className={className} style={style}>
                        <WorkImageSkeleton />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
