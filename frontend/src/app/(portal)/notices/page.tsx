import type { Metadata } from "next";
import { Suspense } from "react";
import { NoticesSkeleton, NoticesWorkspace } from "@/features/portal/components/NoticesWorkspace";

export const metadata: Metadata = {
  title: "공지사항 | 우리투자증권 현업 포털",
};

export default function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<NoticesSkeleton />}>
      <NoticesWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
