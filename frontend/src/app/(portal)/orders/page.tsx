import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderWorkspace, OrderWorkspaceSkeleton } from "@/features/order-management/components/OrderWorkspace";

export const metadata: Metadata = {
  title: "주문 체결 관리 | 우리투자증권 현업 포털",
};

export default function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<OrderWorkspaceSkeleton />}>
      <OrderWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
