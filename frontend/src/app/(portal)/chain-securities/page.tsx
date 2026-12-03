import type { Metadata } from "next";
import { Suspense } from "react";
import { ChainWorkspaceSkeleton } from "@/features/chain-admin/components/SecuritiesWorkspace";
import { SecuritiesWorkspace } from "@/features/chain-admin/components/SecuritiesWorkspace";

export const metadata: Metadata = {
  title: "종목·컨트랙트 등록 | 우리투자증권 현업 포털",
};

export default function SecuritiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ChainWorkspaceSkeleton />}>
      <SecuritiesWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
