import type { Metadata } from "next";
import { Suspense } from "react";
import { FilingWorkspace, FilingWorkspaceSkeleton } from "@/features/filings/components/FilingWorkspace";

export const metadata: Metadata = {
  title: "증권신고 관리 | 우리투자증권 현업 포털",
};

export default function FilingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<FilingWorkspaceSkeleton />}>
      <FilingWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
