import type { Metadata } from "next";
import { Suspense } from "react";
import { ClosureWorkspace, ClosureWorkspaceSkeleton } from "@/features/business-closure/components/ClosurePage";

export const metadata: Metadata = {
  title: "사업 종료 및 권리 소멸 관리 | 우리투자증권 현업 포털",
};

export default function ClosuresPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ClosureWorkspaceSkeleton />}>
      <ClosureWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
