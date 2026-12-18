"use client";

import Image from "next/image";
import { useEffect } from "react";
import waffleStill from "@/public/images/waffle-ascii.png";
import { useWaffleSpin } from "./WaffleSpin";

export function WaffleArtwork() {
  const { loaded, registerSlot } = useWaffleSpin();

  useEffect(() => {
    return () => registerSlot(null);
  }, [registerSlot]);

  return (
    <div className="home-waffle grid size-full min-h-0 select-none place-items-center overflow-hidden [container-type:size]">
      <div
        ref={registerSlot}
        className="relative aspect-5/4 w-[min(100cqw,125cqh,36rem)] 2xl:w-[min(100cqw,125cqh,48rem)]"
        role="img"
        aria-label="A three-dimensional waffle rendered in ASCII characters"
      >
        {!loaded && (
          <Image
            className="object-contain"
            src={waffleStill}
            alt=""
            draggable={false}
            fill
            sizes="(min-width: 96rem) 32rem, (min-width: 40rem) 28rem, 100vw"
            preload
          />
        )}
      </div>
    </div>
  );
}
