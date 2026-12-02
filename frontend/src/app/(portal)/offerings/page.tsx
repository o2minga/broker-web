import type { Metadata } from "next";
import { Suspense } from "react";
import {
  PublishWorkspace,
  PublishWorkspaceSkeleton,
} from "@/features/offering-publish/components/PublishWorkspace";

export const metadata: Metadata = {
  title: "공모상품 공개 관리 | 우리투자증권 현업 포털",
};

export default function OfferingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PublishWorkspaceSkeleton />}>
      <PublishWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
