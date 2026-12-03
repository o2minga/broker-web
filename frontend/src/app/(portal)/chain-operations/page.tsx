import type { Metadata } from "next";
import { Suspense } from "react";
import { ChainWorkspaceSkeleton } from "@/features/chain-admin/components/SecuritiesWorkspace";
import { OperationsWorkspace } from "@/features/chain-admin/components/OperationsWorkspace";

export const metadata: Metadata = {
  title: "체인 작업 이력 | 우리투자증권 현업 포털",
};

export default function OperationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ChainWorkspaceSkeleton />}>
      <OperationsWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
