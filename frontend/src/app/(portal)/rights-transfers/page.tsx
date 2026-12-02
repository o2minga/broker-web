import type { Metadata } from "next";
import { Suspense } from "react";
import { TradeWorkspace, TradeWorkspaceSkeleton } from "@/features/trade-settlement/components/TradeWorkspace";

export const metadata: Metadata = {
  title: "권리이전 및 거래 대사 | 우리투자증권 현업 포털",
};

export default function RightsTransfersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<TradeWorkspaceSkeleton />}>
      <TradeWorkspace variant="transfer" searchParams={searchParams} />
    </Suspense>
  );
}
