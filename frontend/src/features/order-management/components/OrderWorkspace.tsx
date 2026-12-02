import { PageHeader } from "@/shared/ui/PageHeader";
import { parseOrderQuery } from "../query";
import { countOrdersByStatus, getOrderRow, searchOrders } from "../store";
import { OrderDetail } from "./OrderDetail";
import { OrderFilters } from "./OrderFilters";
import { OrderStatusTabs } from "./OrderStatusTabs";
import { OrderTable } from "./OrderTable";

type RawSearchParams = Record<string, string | string[] | undefined>;

export async function OrderWorkspace({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const { query, selectedId } = parseOrderQuery(await searchParams);
  const { items, totalCount } = searchOrders(query);
  const counts = countOrdersByStatus(query);

  // 선택한 주문이 없거나 현재 목록에 없으면 목록의 첫 건을 보여 준다.
  // 다른 필터 때문에 목록 밖이어도 직접 연 주소(?id=)는 열어 준다.
  const detail = (selectedId ? getOrderRow(selectedId) : null) ?? items[0] ?? null;

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "홈", href: "/" }, { label: "거래·정산" }, { label: "주문 체결 관리" }]}
        title="주문 체결 관리"
      />
      <OrderStatusTabs counts={counts} query={query} />
      <OrderFilters query={query} />
      <OrderTable items={items} totalCount={totalCount} query={query} selectedId={detail?.order.id} />
      <div id="detail" aria-hidden className="-mt-5 h-0 scroll-mt-20" />
      {detail ? (
        <OrderDetail row={detail} />
      ) : (
        <section className="flex min-h-[200px] items-center justify-center rounded-2xl border border-line bg-white text-body text-muted shadow-card">
          목록에서 주문을 선택하면 주문 상세가 표시됩니다.
        </section>
      )}
    </>
  );
}

export function OrderWorkspaceSkeleton() {
  return (
    <>
      <div className="h-[100px] animate-pulse rounded-2xl bg-white/60" />
      <div className="h-[56px] animate-pulse rounded-2xl bg-white/60" />
      <div className="h-[76px] animate-pulse rounded-2xl border border-line bg-white shadow-card" />
      <div className="h-[300px] animate-pulse rounded-2xl border border-line bg-white shadow-card" />
      <div className="h-[420px] animate-pulse rounded-2xl border border-line bg-white shadow-card" />
    </>
  );
}
