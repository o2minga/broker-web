import type { Metadata } from "next";
import { Suspense } from "react";
import {
  TermsWorkspace,
  TermsWorkspaceSkeleton,
} from "@/features/offering-terms/components/TermsWorkspace";

export const metadata: Metadata = {
  title: "발행·공모 조건 관리 | 우리투자증권 현업 포털",
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<TermsWorkspaceSkeleton />}>
      <TermsWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
