import { redirect } from "next/navigation";
import { Suspense } from "react";

// 상세는 사업 심사 관리 화면의 오른쪽 패널로 합쳐졌다. 예전·다른 기능의 링크는 그 건을 선택한 화면으로 보낸다.
async function RedirectToReview({ params }: { params: Promise<{ id: string }> }): Promise<null> {
  const { id } = await params;
  redirect(`/applications?id=${encodeURIComponent(id)}`);
}

export default function ApplicationDetailRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <RedirectToReview params={params} />
    </Suspense>
  );
}
