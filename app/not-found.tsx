import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { NotFoundArtwork } from "@/components/artwork/not-found/NotFoundArtwork";

export const metadata: Metadata = {
  title: { absolute: "wafflas.url - not found" },
};

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="grid flex-1 place-items-center overflow-clip border-t border-border px-4 py-20 text-center">
        <div>
          <NotFoundArtwork />
          <p className="mt-2 text-sm text-text-secondary">dead link.</p>
          <Link href="/" className="mt-5 inline-block text-sm underline underline-offset-4">
            back home
          </Link>
        </div>
      </main>
    </div>
  );
}
