import type { Metadata } from "next";
import { Suspense } from "react";
import {
  StatusWorkspace,
  StatusWorkspaceSkeleton,
} from "@/features/subscription-status/components/StatusWorkspace";

export const metadata: Metadata = {
  title: "청약 현황 및 마감 관리 | 우리투자증권 현업 포털",
};

export default function SubscriptionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<StatusWorkspaceSkeleton />}>
      <StatusWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
