import type { Metadata } from "next";
import { Suspense } from "react";
import { TradeWorkspace, TradeWorkspaceSkeleton } from "@/features/trade-settlement/components/TradeWorkspace";

export const metadata: Metadata = {
  title: "거래대금·수수료 결제 관리 | 우리투자증권 현업 포털",
};

export default function TradePaymentsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<TradeWorkspaceSkeleton />}>
      <TradeWorkspace variant="payment" searchParams={searchParams} />
    </Suspense>
  );
}
