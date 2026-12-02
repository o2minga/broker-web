import type { Metadata } from "next";
import { Suspense } from "react";
import { LimitView } from "@/features/products/components/LimitView";
import { ProductViewSkeleton } from "@/features/products/components/TermsView";

export const metadata: Metadata = {
  title: "청약한도 | 우리투자증권 현업 포털",
};

export default function LimitPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ProductViewSkeleton />}>
      <LimitView params={params} />
    </Suspense>
  );
}
