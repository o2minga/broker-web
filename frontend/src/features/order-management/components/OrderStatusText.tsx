import { StatusText, type StatusTone } from "@/shared/ui/StatusText";
import { ORDER_STATUS_LABELS, type OrderStatus } from "../types";

const tones: Record<OrderStatus, StatusTone> = {
  RECEIVED: "progress",
  PARTIAL: "caution",
  FILLED: "done",
  CANCELLED: "neutral",
};

/** 체결 상태 */
export function OrderStatusText({ status }: { status: OrderStatus }) {
  return <StatusText tone={tones[status]}>{ORDER_STATUS_LABELS[status]}</StatusText>;
}
