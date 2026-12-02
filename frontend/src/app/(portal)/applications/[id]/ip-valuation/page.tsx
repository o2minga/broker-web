import { redirect } from "next/navigation";
import { Suspense } from "react";

async function RedirectToReview({ params }: { params: Promise<{ id: string }> }): Promise<null> {
  const { id } = await params;
  redirect(`/applications?id=${encodeURIComponent(id)}&tab=valuation`);
}

export default function IpValuationRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <RedirectToReview params={params} />
    </Suspense>
  );
}
