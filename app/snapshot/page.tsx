import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { SnapshotHeader } from "@/components/snapshot/SnapshotHeader";
import { Questionnaire } from "@/components/snapshot/Questionnaire";

export const metadata: Metadata = {
  title: "Free 80/20 Snapshot",
  description: `Answer 5 quick questions and get the top 3 growth and automation opportunities for your practice, free from ${site.name}.`,
};

function Loading() {
  return (
    <div aria-hidden="true">
      <div className="h-1.5 w-full bg-line" />
      <div className="mx-auto max-w-2xl px-4 pt-10 sm:px-6 sm:pt-16">
        <div className="h-4 w-32 rounded bg-mist" />
        <div className="mt-5 h-12 w-4/5 rounded bg-mist" />
        <div className="mt-10 grid gap-3">
          <div className="h-[72px] rounded-xl bg-mist" />
          <div className="h-[72px] rounded-xl bg-mist" />
          <div className="h-[72px] rounded-xl bg-mist" />
        </div>
      </div>
    </div>
  );
}

export default function SnapshotPage() {
  return (
    <>
      <SnapshotHeader />
      <main id="main" className="min-h-[calc(100dvh-72px)] bg-white">
        <Suspense fallback={<Loading />}>
          <Questionnaire />
        </Suspense>
      </main>
    </>
  );
}
