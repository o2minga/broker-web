import type { Metadata } from "next";
import { Suspense } from "react";
import {
  CompanyWorkspace,
  CompanyWorkspaceSkeleton,
} from "@/features/companies/components/CompanyWorkspace";

export const metadata: Metadata = {
  title: "기업 승인 | 우리투자증권 현업 포털",
};

export default function CompaniesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<CompanyWorkspaceSkeleton />}>
      <CompanyWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
