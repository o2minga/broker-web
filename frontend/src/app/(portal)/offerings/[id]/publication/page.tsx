import type { Metadata } from "next";
import { Suspense } from "react";
import { PublicationView } from "@/features/offerings/components/PublicationView";
import { OfferingViewSkeleton } from "@/features/offerings/components/OfferingHeader";

export const metadata: Metadata = {
  title: "상품 공개 | 우리투자증권 현업 포털",
};

export default function PublicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<OfferingViewSkeleton />}>
      <PublicationView params={params} />
    </Suspense>
  );
}
