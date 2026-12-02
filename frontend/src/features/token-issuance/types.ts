import type { HistoryEntry } from "@/features/applications/types";

export const ISSUE_STATUSES = ["READY", "ISSUING", "ISSUED", "CONFIRMED"] as const;
export type IssueStatus = (typeof ISSUE_STATUSES)[number];

export const ISSUE_STATUS_LABELS: Record<IssueStatus, string> = {
  READY: "발행 준비",
  ISSUING: "발행 진행 중",
  ISSUED: "발행 완료",
  CONFIRMED: "발행 확정",
};

export function isIssueStatus(value: unknown): value is IssueStatus {
  return typeof value === "string" && (ISSUE_STATUSES as readonly string[]).includes(value);
}

export const NETWORK = "Ethereum Sepolia";
export const TOKEN_STANDARD = "ERC-3643";
export const MINT_METHOD = "batchMint";

/** 지금 눌러야 할 다음 단계 */
export type NextStep = "execute" | "finalize" | "confirm";

export interface TokenIssuance {
  applicationId: string;
  productNo: string;
  status: IssueStatus;
  assignee: string;
  /** 발행 근거가 되는 전자등록번호 */
  registrationNo: string;
  /** 발행 좌수 */
  units: string;
  /** 고객계좌부에 최초 기재할 권리자 수 */
  holders: number;
  readyAt: string;
  operationId?: string;
  txHash?: string;
  blockNumber?: number;
  requestedAt?: string;
  finalizedAt?: string;
  confirmedAt?: string;
  log: HistoryEntry[];
}

export interface LedgerEntry {
  accountNo: string;
  investorName: string;
  units: string;
}

export interface IssueQuery {
  title?: string;
  company?: string;
  status?: IssueStatus;
  from?: string;
  to?: string;
  page: number;
  size: number;
}

export type { ActionResult } from "@/features/applications/types";
