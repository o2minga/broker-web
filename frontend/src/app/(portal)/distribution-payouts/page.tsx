import type { Metadata } from "next";
import { Suspense } from "react";
import { DistWorkspaceSkeleton } from "@/features/distribution/components/ReportPage";
import { RoundWorkspace } from "@/features/distribution/components/RoundPages";

export const metadata: Metadata = {
  title: "분배금 지급 관리 | 우리투자증권 현업 포털",
};

export default function DistributionPayoutsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<DistWorkspaceSkeleton />}>
      <RoundWorkspace view="payout" searchParams={searchParams} />
    </Suspense>
  );
}
