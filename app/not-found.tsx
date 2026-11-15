import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "wafflas.url - not found" },
};

export default function NotFound() {
  return (
    <main className="w-full px-4 sm:px-6 lg:px-8">
      <h1>Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </main>
  );
}
