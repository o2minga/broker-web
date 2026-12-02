import type { Metadata } from "next";
import { Suspense } from "react";
import { AllocationView } from "@/features/subscriptions/components/AllocationView";
import { SubscriptionViewSkeleton } from "@/features/subscriptions/components/SubscriptionHeader";

export const metadata: Metadata = {
  title: "배정 | 우리투자증권 현업 포털",
};

export default function AllocationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<SubscriptionViewSkeleton />}>
      <AllocationView params={params} />
    </Suspense>
  );
}
