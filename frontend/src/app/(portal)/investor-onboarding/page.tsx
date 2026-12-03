import type { Metadata } from "next";
import { Suspense } from "react";
import { ChainWorkspaceSkeleton } from "@/features/chain-admin/components/SecuritiesWorkspace";
import { InvestorsWorkspace } from "@/features/chain-admin/components/InvestorsWorkspace";

export const metadata: Metadata = {
  title: "투자자 검증·지갑·신원 | 우리투자증권 현업 포털",
};

export default function InvestorsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ChainWorkspaceSkeleton />}>
      <InvestorsWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
