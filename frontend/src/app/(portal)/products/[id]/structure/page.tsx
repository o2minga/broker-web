import type { Metadata } from "next";
import { Suspense } from "react";
import { StructureView } from "@/features/products/components/StructureView";
import { ProductViewSkeleton } from "@/features/products/components/TermsView";

export const metadata: Metadata = {
  title: "공동사업 구조 | 우리투자증권 현업 포털",
};

export default function StructurePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ProductViewSkeleton />}>
      <StructureView params={params} />
    </Suspense>
  );
}
