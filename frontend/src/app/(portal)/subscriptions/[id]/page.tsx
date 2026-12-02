import type { Metadata } from "next";
import { Suspense } from "react";
import { StatusView } from "@/features/subscriptions/components/StatusView";
import { SubscriptionViewSkeleton } from "@/features/subscriptions/components/SubscriptionHeader";

export const metadata: Metadata = {
  title: "청약 현황 | 우리투자증권 현업 포털",
};

export default function SubscriptionStatusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<SubscriptionViewSkeleton />}>
      <StatusView params={params} />
    </Suspense>
  );
}
