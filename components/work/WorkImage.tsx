"use client";

import Image from "next/image";
import { useState } from "react";
import {
  WorkImageSkeleton,
  workImageFrameClassName,
} from "@/components/work/skeletons/WorkImageSkeleton";
import type { WorkImageData } from "@/components/work/workItems";

type WorkImageProps = {
  image: WorkImageData;
  priority?: boolean;
};

export function WorkImage({ image, priority = false }: WorkImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  return (
    <div className={workImageFrameClassName} aria-busy={status === "loading"}>
      {status === "loading" && <WorkImageSkeleton />}
      {status === "error" ? (
        <div
          role="img"
          aria-label={`${image.alt} — image unavailable`}
          className="absolute inset-0 grid place-items-center bg-foreground/5 px-4 text-center text-xs text-text-secondary"
        >
          Image unavailable
        </div>
      ) : (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload={priority}
          sizes="(min-width: 1536px) 780px, (min-width: 1280px) 700px, (min-width: 1024px) 600px, (min-width: 768px) 480px, 300px"
          className={`pointer-events-none object-cover select-none motion-safe:transition-opacity motion-safe:duration-300 ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
          draggable={false}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}
