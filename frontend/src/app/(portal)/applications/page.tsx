import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ReviewWorkspace,
  ReviewWorkspaceSkeleton,
} from "@/features/applications/components/ReviewWorkspace";

export const metadata: Metadata = {
  title: "사업 심사 관리 | 우리투자증권 현업 포털",
};

export default function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ReviewWorkspaceSkeleton />}>
      <ReviewWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
