import type { Metadata } from "next";
import { Suspense } from "react";
import { AllocWorkspace, AllocWorkspaceSkeleton } from "@/features/allocation-mgmt/components/AllocWorkspace";

export const metadata: Metadata = {
  title: "배정 관리 | 우리투자증권 현업 포털",
};

export default function AllocationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<AllocWorkspaceSkeleton />}>
      <AllocWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
