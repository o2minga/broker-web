import type { Metadata } from "next";
import { Suspense } from "react";
import { ProspectusView } from "@/features/offerings/components/ProspectusView";
import { OfferingViewSkeleton } from "@/features/offerings/components/OfferingHeader";

export const metadata: Metadata = {
  title: "투자설명서 | 우리투자증권 현업 포털",
};

export default function ProspectusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<OfferingViewSkeleton />}>
      <ProspectusView params={params} />
    </Suspense>
  );
}
