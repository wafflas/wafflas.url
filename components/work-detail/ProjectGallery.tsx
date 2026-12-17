import Image from "next/image";
import type { WorkImageData } from "@/components/work/workItems";

export function ProjectGallery({
  images,
}: {
  images: readonly WorkImageData[];
}) {
  const rows: Array<[WorkImageData] | [WorkImageData, WorkImageData]> = [];

  for (let index = 0; index < images.length; index += 1) {
    const image = images[index];
    const next = images[index + 1];
    if (image.height > image.width && next && next.height > next.width) {
      rows.push([image, next]);
      index += 1;
    } else {
      rows.push([image]);
    }
  }

  return (
    <div
      role="region"
      aria-label="Project images"
      data-header-scroll
      tabIndex={0}
      className="space-y-2 p-2 focus-visible:outline-offset-[-3px] md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain"
    >
      {rows.map(([image, pairedImage], index) =>
        pairedImage ? (
          <div key={image.src} className="mx-auto grid max-w-3xl grid-cols-2 items-start gap-2">
            <ProjectImage image={image} sizes="(min-width: 768px) 384px, 50vw" />
            <ProjectImage image={pairedImage} sizes="(min-width: 768px) 384px, 50vw" />
          </div>
        ) : (
          <ProjectImage
            key={image.src}
            image={image}
            priority={index === 0}
            sizes={image.height > image.width ? "(min-width: 448px) 448px, 100vw" : "(min-width: 1280px) 67vw, (min-width: 768px) 55vw, 100vw"}
            className={image.height > image.width ? "mx-auto max-w-md" : ""}
          />
        ),
      )}
    </div>
  );
}

function ProjectImage({
  image,
  priority = false,
  sizes,
  className = "",
}: {
  image: WorkImageData;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-sm border border-border bg-foreground/5 ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        preload={priority}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </figure>
  );
}
