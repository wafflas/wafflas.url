import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { BeetleArtwork } from "@/components/artwork/beetle/BeetleArtwork";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "contact",
  description: "Contact wafflas.url about a creative development project.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-1 flex-col">
      <a
        href="#main-content"
        className="sr-only z-10 bg-background px-4 py-3 focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header />
      <main
        id="main-content"
        className="relative isolate grid flex-1 place-items-center overflow-clip border-t border-border px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <BeetleArtwork />
        <div className="relative z-10 w-full max-w-2xl">
          <h1 className="sr-only">Contact</h1>
          <ContactForm />
        </div>
      </main>
    </div>
  );
}
