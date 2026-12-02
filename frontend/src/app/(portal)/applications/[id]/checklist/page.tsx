import { redirect } from "next/navigation";
import { Suspense } from "react";

async function RedirectToReview({ params }: { params: Promise<{ id: string }> }): Promise<null> {
  const { id } = await params;
  redirect(`/applications?id=${encodeURIComponent(id)}&tab=review`);
}

export default function ChecklistRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <RedirectToReview params={params} />
    </Suspense>
  );
}
