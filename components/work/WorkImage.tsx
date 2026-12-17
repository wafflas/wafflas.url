"use client";

import Image from "next/image";
import { useState } from "react";
import {
  getWorkImageFrame,
  WorkImageSkeleton,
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
  const { className, style, sizes } = getWorkImageFrame(image);

  return (
    <div className={className} style={style} aria-busy={status === "loading"}>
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
          sizes={sizes}
          className={`pointer-events-none object-contain select-none motion-safe:transition-opacity motion-safe:duration-300 ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
          draggable={false}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}
