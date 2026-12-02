import type { Metadata } from "next";
import { Suspense } from "react";
import { PrWorkspace, PrWorkspaceSkeleton } from "@/features/payment-refund/components/PrWorkspace";

export const metadata: Metadata = {
  title: "납입·환불 관리 | 우리투자증권 현업 포털",
};

export default function PaymentRefundsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PrWorkspaceSkeleton />}>
      <PrWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
