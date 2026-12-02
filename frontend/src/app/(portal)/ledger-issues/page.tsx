import type { Metadata } from "next";
import { Suspense } from "react";
import { LedgerWorkspace, LedgerWorkspaceSkeleton } from "@/features/ledger-issues/components/LedgerPage";

export const metadata: Metadata = {
  title: "원장 실패·불일치 및 재처리 관리 | 우리투자증권 현업 포털",
};

export default function LedgerIssuesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<LedgerWorkspaceSkeleton />}>
      <LedgerWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
