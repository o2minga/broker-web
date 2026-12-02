import type { Metadata } from "next";
import { Suspense } from "react";
import { IssuanceView } from "@/features/issuance/components/IssuanceView";
import { OfferingViewSkeleton } from "@/features/offerings/components/OfferingHeader";

export const metadata: Metadata = {
  title: "발행 요청 | 우리투자증권 현업 포털",
};

export default function IssuancePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<OfferingViewSkeleton />}>
      <IssuanceView params={params} />
    </Suspense>
  );
}
