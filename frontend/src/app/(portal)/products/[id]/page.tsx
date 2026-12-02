import type { Metadata } from "next";
import { Suspense } from "react";
import { TermsView } from "@/features/products/components/TermsView";
import { ProductViewSkeleton } from "@/features/products/components/TermsView";

export const metadata: Metadata = {
  title: "발행 조건 | 우리투자증권 현업 포털",
};

export default function TermsPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ProductViewSkeleton />}>
      <TermsView params={params} />
    </Suspense>
  );
}
