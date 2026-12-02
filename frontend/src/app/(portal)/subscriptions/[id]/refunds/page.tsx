import type { Metadata } from "next";
import { Suspense } from "react";
import { RefundView } from "@/features/subscriptions/components/RefundView";
import { SubscriptionViewSkeleton } from "@/features/subscriptions/components/SubscriptionHeader";

export const metadata: Metadata = {
  title: "증거금 환불 | 우리투자증권 현업 포털",
};

export default function RefundPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<SubscriptionViewSkeleton />}>
      <RefundView params={params} />
    </Suspense>
  );
}
