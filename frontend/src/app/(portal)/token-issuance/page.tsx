import type { Metadata } from "next";
import { Suspense } from "react";
import { IssueWorkspace, IssueWorkspaceSkeleton } from "@/features/token-issuance/components/IssueWorkspace";

export const metadata: Metadata = {
  title: "토큰 발행 관리 | 우리투자증권 현업 포털",
};

export default function TokenIssuancePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<IssueWorkspaceSkeleton />}>
      <IssueWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
