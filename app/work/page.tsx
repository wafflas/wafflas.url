import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { WorkList } from "@/components/work/WorkList";
import { WorkListSkeleton } from "@/components/work/skeletons/WorkListSkeleton";

export const metadata: Metadata = {
  title: "work",
  description: "Selected creative development work by wafflas.url.",
};

export default function WorkPage() {
  return (
    <div className="min-h-dvh overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only z-10 bg-background px-4 py-3 focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header />
      <Suspense fallback={<WorkListSkeleton />}>
        <WorkList />
      </Suspense>
    </div>
  );
}
