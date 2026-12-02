// 종목 거래 관리 저장소(Mock). 발행과 최초 권리 대사가 끝난 증권이 종목으로 들어온다.
// 별도 거래지원 승인은 없다. 발행 확정과 대사가 끝나면 자동으로 거래 가능이 되고,
// 직원은 거래를 제한·해제한다. 종료는 사업 종료 절차가 처리한다.
import { appendHistory, getApplication } from "@/features/applications/store";
import type { Application } from "@/features/applications/types";
import { issuanceOf, listReconciledIssuances } from "@/features/token-issuance/store";
import { kstDateKey } from "@/shared/lib/datetime";
import {
  CLOSURE_CONFIRM_REASON,
  CLOSURE_REASON,
  EXCHANGES,
  REASON_MAX,
  TRADABLE_ACTION,
  type Listing,
  type ListingQuery,
  type ListingStatus,
} from "./types";

export class ListingRuleError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

const globalStore = globalThis as typeof globalThis & { __listingStoreV4?: Map<string, Listing> };

/** 기초자산 유형은 사업유형에서 정한다. */
export function assetTypeOf(application: Application): string {
  const category = application.project.category;
  if (category === "특허/IP 사업화") return "지식재산권(IP)";
  if (category === "신제품 양산") return "유형자산(설비)";
  return "사업수익권";
}

function codeOf(productNo: string): string {
  return `STO${String(120 + Number.parseInt(productNo.slice(-4), 10)).padStart(6, "0")}`;
}

/** 발행이 확정된 종목은 자동으로 거래 가능이 된다(거래지원 승인 단계 없음). */
function syncTradable(listing: Listing) {
  if (listing.status !== "NOT_TRADABLE") return;
  const issuance = issuanceOf(listing.applicationId);
  if (issuance?.status !== "CONFIRMED" || !issuance.confirmedAt) return;
  listing.status = "TRADABLE";
  listing.tradableAt = issuance.confirmedAt;
  listing.history.push({
    at: issuance.confirmedAt,
    actor: "시스템",
    action: TRADABLE_ACTION,
    note: "발행 확정·대사 완료로 자동 전환",
  });
}

function store(): Map<string, Listing> {
  globalStore.__listingStoreV4 ??= new Map();
  const map = globalStore.__listingStoreV4;
  // 발행·대사가 끝난 증권은 거래 불가 상태로 종목에 들어온다.
  for (const issuance of listReconciledIssuances()) {
    if (map.has(issuance.applicationId)) continue;
    const application = getApplication(issuance.applicationId);
    if (!application) continue;
    const at = issuance.finalizedAt ?? issuance.readyAt;
    map.set(issuance.applicationId, {
      applicationId: issuance.applicationId,
      productNo: issuance.productNo,
      code: codeOf(issuance.productNo),
      name: application.project.title,
      status: "NOT_TRADABLE",
      exchange: EXCHANGES[0],
      registeredAt: at,
      history: [{ at, actor: "시스템", action: "종목 등록", note: "발행·최초 권리 대사 완료" }],
    });
  }
  for (const listing of map.values()) syncTradable(listing);
  return map;
}

export interface ListingRow {
  listing: Listing;
  application: Application;
  units: string;
}

function toRow(listing: Listing): ListingRow | null {
  const application = getApplication(listing.applicationId);
  const issuance = issuanceOf(listing.applicationId);
  return application && issuance ? { listing, application, units: issuance.units } : null;
}

function includes(haystack: string, needle?: string) {
  const text = needle?.trim().toLowerCase();
  return !text || haystack.toLowerCase().includes(text);
}

function matches(row: ListingRow, filter: ListingQuery) {
  if (!includes(row.listing.code, filter.code)) return false;
  if (!includes(row.listing.name, filter.name)) return false;
  if (!includes(row.application.company.name, filter.company)) return false;
  if (filter.status && row.listing.status !== filter.status) return false;
  if (filter.exchange && row.listing.exchange !== filter.exchange) return false;
  const date = kstDateKey(row.listing.registeredAt);
  return (!filter.from || date >= filter.from) && (!filter.to || date <= filter.to);
}

function allRows(): ListingRow[] {
  return [...store().values()].map(toRow).filter((row): row is ListingRow => row !== null);
}

export function searchListings(query: ListingQuery): { items: ListingRow[]; totalCount: number } {
  const filtered = allRows()
    .filter((row) => matches(row, query))
    .sort((a, b) => b.listing.code.localeCompare(a.listing.code));
  const start = (query.page - 1) * query.size;
  return { items: filtered.slice(start, start + query.size), totalCount: filtered.length };
}

export function getListingRow(code: string): ListingRow | null {
  return allRows().find((row) => row.listing.code === code) ?? null;
}

function mustGet(code: string): Listing {
  const listing = [...store().values()].find((item) => item.code === code);
  if (!listing) throw new ListingRuleError("LST-404", "종목을 찾을 수 없습니다.");
  return listing;
}

function assertStatus(listing: Listing, allowed: ListingStatus[], action: string) {
  if (!allowed.includes(listing.status)) {
    throw new ListingRuleError(
      "LST-409",
      `현재 상태에서는 ${action}할 수 없습니다. 화면을 새로고침해 최신 상태를 확인해 주세요.`,
    );
  }
}

function record(listing: Listing, actor: string, action: string, note?: string, at = new Date().toISOString()) {
  listing.history.push({ at, actor, action, note });
}

export function restrictTrading(code: string, reason: string, actor: string, nowIso: string) {
  const listing = mustGet(code);
  assertStatus(listing, ["TRADABLE"], "거래를 제한");
  const text = reason.trim();
  if (text === "") throw new ListingRuleError("LST-006", "제한 사유를 입력해 주세요.");
  if (text.length > REASON_MAX) throw new ListingRuleError("LST-006", `사유는 ${REASON_MAX}자 이내로 입력해 주세요.`);
  listing.status = "RESTRICTED";
  listing.restrictReason = text;
  record(listing, actor, "거래 제한", text, nowIso);
}

/** 제한 해제: 발행 확정이 끝났고 사업 종료 대기가 아닌 종목만 거래 가능으로 돌아온다. */
export function resumeTrading(code: string, actor: string, nowIso: string) {
  const listing = mustGet(code);
  assertStatus(listing, ["RESTRICTED"], "거래 제한을 해제");
  if (listing.restrictReason === CLOSURE_REASON) {
    throw new ListingRuleError("LST-409", "사업 종료 절차가 진행 중인 종목은 거래 제한을 해제할 수 없습니다.");
  }
  if (issuanceOf(listing.applicationId)?.status !== "CONFIRMED") {
    throw new ListingRuleError("LST-422", "발행 확정이 끝나지 않은 종목은 거래 제한을 해제할 수 없습니다.");
  }
  listing.status = "TRADABLE";
  listing.restrictReason = undefined;
  record(listing, actor, "거래 제한 해제", undefined, nowIso);
}

/** 거래 종료: 사업 종료 및 권리 소멸 절차가 종료를 확정할 때만 호출된다. */
export function closeTrading(code: string, reason: string, actor: string, nowIso: string) {
  const listing = mustGet(code);
  assertStatus(listing, ["TRADABLE", "RESTRICTED"], "거래를 종료");
  if (reason !== CLOSURE_CONFIRM_REASON) {
    throw new ListingRuleError("LST-409", "거래 종료는 사업 종료 및 권리 소멸 관리에서 종료를 확정할 때 처리됩니다.");
  }
  listing.status = "CLOSED";
  listing.closedAt = nowIso;
  record(listing, actor, "거래 종료", reason, nowIso);
  appendHistory(listing.applicationId, actor, "거래 종료", listing.code);
}

/** 종목코드로 거래 정보를 찾는다. 주문 단계가 거래 가능 여부를 확인하는 데 쓴다. */
export function listingByCode(code: string): Listing | undefined {
  return [...store().values()].find((item) => item.code === code);
}

/** 모든 종목(상태와 무관). 권리·사업 관리 화면이 종목 기준으로 읽는다. */
export function allListings(): Listing[] {
  return [...store().values()];
}

export function listingByApplication(applicationId: string): Listing | undefined {
  return store().get(applicationId);
}
