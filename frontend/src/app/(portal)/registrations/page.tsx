import type { Metadata } from "next";
import { Suspense } from "react";
import { RegWorkspace, RegWorkspaceSkeleton } from "@/features/registrations/components/RegWorkspace";

export const metadata: Metadata = {
  title: "전자등록 관리 | 우리투자증권 현업 포털",
};

export default function RegistrationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<RegWorkspaceSkeleton />}>
      <RegWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
