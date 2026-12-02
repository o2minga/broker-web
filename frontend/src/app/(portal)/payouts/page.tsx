import type { Metadata } from "next";
import { Suspense } from "react";
import { PayWorkspace, PayWorkspaceSkeleton } from "@/features/payout/components/PayWorkspace";

export const metadata: Metadata = {
  title: "조달금 지급 관리 | 우리투자증권 현업 포털",
};

export default function PayoutsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PayWorkspaceSkeleton />}>
      <PayWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
