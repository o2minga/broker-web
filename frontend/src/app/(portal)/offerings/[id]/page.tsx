import type { Metadata } from "next";
import { Suspense } from "react";
import { FilingView } from "@/features/offerings/components/FilingView";
import { OfferingViewSkeleton } from "@/features/offerings/components/OfferingHeader";

export const metadata: Metadata = {
  title: "증권신고서 | 우리투자증권 현업 포털",
};

export default function FilingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<OfferingViewSkeleton />}>
      <FilingView params={params} />
    </Suspense>
  );
}
