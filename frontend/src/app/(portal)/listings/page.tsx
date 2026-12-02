import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ListingWorkspace,
  ListingWorkspaceSkeleton,
} from "@/features/listing-support/components/ListingWorkspace";

export const metadata: Metadata = {
  title: "거래지원 및 종목 관리 | 우리투자증권 현업 포털",
};

export default function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ListingWorkspaceSkeleton />}>
      <ListingWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
