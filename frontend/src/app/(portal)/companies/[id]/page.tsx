import { redirect } from "next/navigation";
import { Suspense } from "react";

// 상세는 목록 화면의 오른쪽 패널로 합쳐졌다. 예전 주소로 들어오면 그 건을 선택한 목록으로 보낸다.
async function RedirectToWorkspace({ params }: { params: Promise<{ id: string }> }): Promise<null> {
  const { id } = await params;
  redirect(`/companies?id=${encodeURIComponent(id)}`);
}

export default function CompanyDetailRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <RedirectToWorkspace params={params} />
    </Suspense>
  );
}
