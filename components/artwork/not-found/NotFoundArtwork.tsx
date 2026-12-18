import { Flies } from "../fly/Flies";

export function NotFoundArtwork() {
  return (
    <div className="relative w-[min(88vw,28rem)] [container-type:inline-size]">
      <h1 className="pt-[12cqw] font-pixel text-[36cqw] leading-none">
        404<span className="sr-only"> Page not found</span>
      </h1>
      <Flies />
    </div>
  );
}
