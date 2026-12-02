import type { Metadata } from "next";
import { Suspense } from "react";
import {
  RequestWorkspace,
  RequestWorkspaceSkeleton,
} from "@/features/issuance-requests/components/RequestWorkspace";

export const metadata: Metadata = {
  title: "발행 신청 관리 | 우리투자증권 현업 포털",
};

export default function IssuanceRequestsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<RequestWorkspaceSkeleton />}>
      <RequestWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
