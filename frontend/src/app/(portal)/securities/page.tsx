import type { Metadata } from "next";
import { Suspense } from "react";
import { SecuritiesWorkspace, SecuritiesWorkspaceSkeleton } from "@/features/rights-ledger/components/SecuritiesPage";

export const metadata: Metadata = {
  title: "발행증권 및 권리자 관리 | 우리투자증권 현업 포털",
};

export default function SecuritiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<SecuritiesWorkspaceSkeleton />}>
      <SecuritiesWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
