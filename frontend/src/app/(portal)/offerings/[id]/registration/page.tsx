import type { Metadata } from "next";
import { Suspense } from "react";
import { RegistrationView } from "@/features/issuance/components/RegistrationView";
import { OfferingViewSkeleton } from "@/features/offerings/components/OfferingHeader";

export const metadata: Metadata = {
  title: "전자등록·보유 반영 | 우리투자증권 현업 포털",
};

export default function RegistrationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<OfferingViewSkeleton />}>
      <RegistrationView params={params} />
    </Suspense>
  );
}
