import type { Metadata } from "next";
import { Suspense } from "react";
import { DistWorkspaceSkeleton } from "@/features/distribution/components/ReportPage";
import { RoundWorkspace } from "@/features/distribution/components/RoundPages";

export const metadata: Metadata = {
  title: "이익분배 정산 내역 | 우리투자증권 현업 포털",
};

export default function DistributionSettlementsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<DistWorkspaceSkeleton />}>
      <RoundWorkspace view="settlement" searchParams={searchParams} />
    </Suspense>
  );
}
