import type { Metadata } from "next";
import { Suspense } from "react";
import { DistWorkspaceSkeleton, ReportWorkspace } from "@/features/distribution/components/ReportPage";

export const metadata: Metadata = {
  title: "사업 실적 및 분배금 산정 | 우리투자증권 현업 포털",
};

export default function PerformancesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<DistWorkspaceSkeleton />}>
      <ReportWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
