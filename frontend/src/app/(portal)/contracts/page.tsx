import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ContractWorkspace,
  ContractWorkspaceSkeleton,
} from "@/features/contracts/components/ContractWorkspace";

export const metadata: Metadata = {
  title: "투자계약 관리 | 우리투자증권 현업 포털",
};

export default function ContractsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ContractWorkspaceSkeleton />}>
      <ContractWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
