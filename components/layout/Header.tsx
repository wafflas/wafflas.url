"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import { ScrambleLink } from "@/components/ui/ScrambleText";

const navigation = [
  { label: "work", href: "/work" },
  { label: "about", href: "/about" },
  { label: "contact", href: "/contact" },
] as const;

const collapseAfter = 64;
const directionThreshold = 16;

export function Header() {
  return (
    <Suspense fallback={<HeaderContent pathname="" />}>
      <ActiveHeader />
    </Suspense>
  );
}

function ActiveHeader() {
  return <HeaderContent pathname={usePathname()} />;
}

function HeaderContent({ pathname }: { pathname: string }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const logo = logoRef.current;
    const nav = navRef.current;
    if (!pathname || !row || !logo || !nav) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const links = Array.from(nav.querySelectorAll("li"));
      const travelToCenter = (element: HTMLElement) =>
        row.clientWidth / 2 - (element.offsetLeft + element.offsetWidth / 2);

      const timeline = gsap.timeline({
        paused: true,
        defaults: { immediateRender: false },
      });
      const firstLinkStart = 0.05;
      const linkStagger = 0.05;
      const linkDuration = 0.4;
      const fadeDuration = 0.105;
      const lastLinkArrival =
        firstLinkStart + (links.length - 1) * linkStagger + linkDuration;

      timeline
        .set(nav, { pointerEvents: "none" }, 0.001)
        .fromTo(
          logo,
          { x: 0, rotation: 0 },
          {
            x: () => travelToCenter(logo),
            rotation: 360,
            duration: 0.51,
            ease: "power1.inOut",
          },
          0,
        )
        .fromTo(
          logo,
          { scale: 1 },
          {
            scale: 1.04,
            duration: 0.035,
            ease: "power1.out",
          },
          lastLinkArrival,
        )
        .fromTo(
          logo,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 0.055,
            ease: "power2.out",
          },
          lastLinkArrival + 0.035,
        );

      links.forEach((link, index) => {
        const start = firstLinkStart + index * linkStagger;
        timeline
          .fromTo(
            link,
            { x: 0, scale: 1 },
            {
              x: () => travelToCenter(link),
              scale: 0.15,
              duration: linkDuration,
              ease: "power1.in",
            },
            start,
          )
          .fromTo(
            link,
            { opacity: 1 },
            {
              opacity: 0,
              duration: fadeDuration,
              ease: "power2.in",
            },
            start + linkDuration - fadeDuration,
          );
      });

      let compact = false;
      let scrollY = Math.max(0, window.scrollY);
      let turnY = scrollY;

      const showForKeyboard = () => {
        const focused = document.activeElement;
        if (!row.contains(focused) || !focused?.matches(":focus-visible"))
          return false;
        if (compact || timeline.time() > 0) timeline.pause(0);
        compact = false;
        turnY = scrollY;
        return true;
      };

      function handleScroll({ target }: Event) {
        const gallery =
          target instanceof HTMLElement &&
          target.hasAttribute("data-header-scroll")
            ? target
            : null;
        if (target !== document && !gallery) return;

        const rawY = gallery ? gallery.scrollTop : window.scrollY;
        const maxY = gallery
          ? Math.max(0, gallery.scrollHeight - gallery.clientHeight)
          : Math.max(
              0,
              document.documentElement.scrollHeight - window.innerHeight,
            );
        scrollY = Math.min(Math.max(0, rawY), maxY);
        if (showForKeyboard()) return;

        if (compact) {
          turnY = Math.max(turnY, scrollY);
          if (scrollY > 0 && turnY - scrollY < directionThreshold) return;
          compact = false;
          turnY = scrollY;
          timeline.reverse();
        } else {
          turnY = Math.min(turnY, scrollY);
          if (scrollY < collapseAfter || scrollY - turnY < directionThreshold)
            return;
          compact = true;
          turnY = scrollY;
          timeline.play();
        }
      }

      const resize = new ResizeObserver(() => {
        const time = timeline.time();
        // Recalculate the travel distances from the new layout at the same point in the animation.
        timeline.time(0, true).invalidate().time(time, true);
      });
      resize.observe(row);
      resize.observe(nav);
      document.addEventListener("scroll", handleScroll, {
        capture: true,
        passive: true,
      });
      row.addEventListener("focusin", showForKeyboard);

      return () => {
        resize.disconnect();
        document.removeEventListener("scroll", handleScroll, true);
        row.removeEventListener("focusin", showForKeyboard);
      };
    });

    return () => motion.revert();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 shrink-0 py-6 sm:py-8">
      <div
        ref={rowRef}
        className="relative flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          ref={logoRef}
          href="/"
          aria-label="Wafflasurl home"
          className="relative z-10 shrink-0"
        >
          <Logo className="size-12 sm:size-16" />
        </Link>
        <nav ref={navRef} aria-label="Main navigation">
          <ul className="flex items-center text-md lg:text-xl">
            {navigation.map((item, index) => (
              <li
                key={item.label}
                className="flex items-center gap-3 pl-3 whitespace-nowrap first:pl-0 sm:gap-6 sm:pl-6"
              >
                {index > 0 && (
                  <span aria-hidden="true" className="flex items-center">
                    <Image
                      src="/images/nav-separator-mobile.svg"
                      alt=""
                      width={4}
                      height={4}
                      className="-scale-y-100 sm:hidden"
                    />
                    <Image
                      src="/images/nav-separator.svg"
                      alt=""
                      width={6}
                      height={6}
                      className="hidden -scale-y-100 sm:block"
                    />
                  </span>
                )}
                <ScrambleLink
                  href={item.href}
                  aria-label={`Go to ${item.label} page`}
                  aria-current={
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)
                      ? "page"
                      : undefined
                  }
                  className={`inline-flex min-h-11 items-center ${pathname === item.href || pathname.startsWith(`${item.href}/`) ? "text-foreground/40" : "text-foreground"}`}
                >
                  {item.label}
                </ScrambleLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
