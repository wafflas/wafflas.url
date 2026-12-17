export type WorkImageData = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type WorkItem = {
  slug: string;
  client: string;
  year: string;
  title: string;
  description: string;
  designAndDevelopmentCredit?: string;
  images: readonly WorkImageData[];
};

export const workItems: readonly WorkItem[] = [
  {
    slug: "twelveebook",
    client: "TWELVEE",
    year: "2025",
    title: "Twelveebook",
    description:
      "A retro social site for Twelvee with a news feed, an artist profile, a browser game, and a soundboard.",
    images: [
      {
        src: "/images/work/current/twelveebook/feed-desktop.webp",
        alt: "Twelveebook’s orange news feed with posts and photos by Twelvee",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/work/current/twelveebook/profile-desktop.webp",
        alt: "The Twelvee artist profile and its early social-web layout",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/work/current/twelveebook/profile-mobile.webp",
        alt: "The Twelvee artist profile on a narrow phone screen",
        width: 414,
        height: 820,
      },
      {
        src: "/images/work/current/twelveebook/sounds-mobile.webp",
        alt: "The Twelveebook soundboard with six orange buttons on mobile",
        width: 414,
        height: 820,
      },
    ],
  },
  {
    slug: "wakenswag",
    client: "Wake N Bake",
    year: "2026",
    title: "Wake N Swag",
    description:
      "A Shopify storefront for clothing and drum kits with a console-style menu, CRT scanlines, and a product browser built around keyboard navigation.",
    images: [
      {
        src: "/images/work/current/wakenswag/menu-desktop.webp",
        alt: "Wake N Swag console-style menu with a glowing figure and Swag, Drumkits and Info links",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/work/current/wakenswag/product-desktop.webp",
        alt: "The Wake N Swag red cap product view with a red CRT backdrop",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/work/current/wakenswag/drumkits-desktop.webp",
        alt: "Wake N Swag drum kits laid out as selectable console memory cards",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/work/current/wakenswag/menu-mobile.webp",
        alt: "Wake N Swag’s glowing figure above the stacked game-style navigation on mobile",
        width: 414,
        height: 820,
      },
      {
        src: "/images/work/current/wakenswag/product-mobile.webp",
        alt: "Wake N Swag’s mobile red cap product view with the price and quantity controls",
        width: 414,
        height: 820,
      },
    ],
  },
  {
    slug: "ksekollaz",
    client: "Stella petasi",
    year: "2026",
    title: "Ksekollaz",
    description:
      "A portfolio for Stella Petasi’s digital collages, presented as a continuous horizontal gallery with titles for each work.",
    images: [
      {
        src: "/images/work/current/ksekollaz/gallery-desktop.webp",
        alt: "Ksekollaz desktop gallery with a bottom-aligned strip of Stella Petasi’s collages",
        width: 1440,
        height: 620,
      },
      {
        src: "/images/work/current/ksekollaz/collage-strip-desktop.webp",
        alt: "Close view of the Ksekollaz strip with the Naxos, Kafes, and Yperlousati Athina collages",
        width: 1440,
        height: 342,
      },
      {
        src: "/images/work/current/ksekollaz/gallery-mobile.webp",
        alt: "Ksekollaz mobile gallery showing Giagia and Enoikiazetai",
        width: 414,
        height: 660,
      },
      {
        src: "/images/work/current/ksekollaz/collage-mobile.webp",
        alt: "The Ksekollaz mobile gallery after dragging to Naxos and Kafes",
        width: 414,
        height: 660,
      },
    ],
  },
  {
    slug: "datelie",
    client: "Drinkdamilk",
    year: "2026",
    title: "Datelie",
    description:
      "A fashion storefront built around editorial photography, a filterable catalogue, and a distinct mobile navigation.",
    designAndDevelopmentCredit: "wafflas.url & piwebstudio",
    images: [
      {
        src: "/images/work/current/datelie/storefront-desktop.webp",
        alt: "Datelie storefront with pink navigation and a streetwear campaign photograph",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/work/current/datelie/collection-desktop.webp",
        alt: "Datelie’s collection grid and desktop filtering sidebar",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/work/current/datelie/storefront-mobile.webp",
        alt: "Datelie’s campaign photograph and shop button on mobile",
        width: 414,
        height: 820,
      },
      {
        src: "/images/work/current/datelie/navigation-mobile.webp",
        alt: "The Datelie mobile navigation expanded over the storefront",
        width: 414,
        height: 820,
      },
    ],
  },
];
