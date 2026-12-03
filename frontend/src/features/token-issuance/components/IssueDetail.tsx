import { confirmationOf } from "@/features/offering-terms/store";
import { formatUnits } from "@/shared/lib/money";
import { dotDateTime, ledgerTotal, shorten, tokenAddressOf } from "../chain";
import { demoApprovalTxHash, ledgerOf, manifestOf, nextStepOf, ownerAddressOfIssue, reconcile, type IssueRow } from "../store";
import { MINT_METHOD, NETWORK, TOKEN_STANDARD } from "../types";
import { IssueDetailClient, type IssueView } from "./IssueDetailClient";

const dash = "-";

function buildView({ issuance, application }: IssueRow): IssueView {
  const status = issuance.status;
  const ledger = ledgerOf(issuance);
  const recon = reconcile(issuance);
  const issued = status === "ISSUED" || status === "CONFIRMED";
  const manifest = manifestOf(issuance);
  const approvalState = issuance.ownerApproval ? "VERIFIED" : status === "WAITING_APPROVAL" ? "WAITING" : "NOT_READY";
  const termsVersion = confirmationOf(application.id)?.refs.termsVersion;

  const onchainLabel = issued ? formatUnits(recon.onchain) : dash;
  const matchLabel = issued ? (recon.matched ? "일치" : "불일치") : "대기";
  const proofLabel = issued ? "finalized (확인 완료)" : status === "ISSUING" ? "처리 중 (블록 확정 대기)" : "대기";
  const proofTone = issued ? "ok" : "wait";

  return {
    productNo: issuance.productNo,
    title: application.project.title,
    status,
    next: nextStepOf(issuance),
    approval: {
      kind: "ISSUANCE",
      tokenAddress: manifest.tokenAddress,
      ownerAddress: ownerAddressOfIssue(issuance.productNo),
      total: manifest.total,
      hash: manifest.hash,
      lines: manifest.lines,
      state: approvalState,
      approval: issuance.ownerApproval,
      // 시연용 값은 개발 환경에서만 내려보낸다.
      demoTxHash: approvalState === "WAITING" && process.env.NODE_ENV !== "production" ? demoApprovalTxHash(issuance.productNo) : undefined,
    },
    basic: [
      ["상품번호", issuance.productNo],
      ["상품명", application.project.title],
      ["기업명", application.company.name],
      ["증권 유형", "투자계약증권"],
      ["발행 좌수", formatUnits(issuance.units)],
      ["공모 조건 버전", termsVersion ? `v${termsVersion}.0` : dash],
      ["담당자", issuance.assignee],
    ],
    chain: [
      { label: "네트워크", value: NETWORK },
      { label: "토큰 표준", value: TOKEN_STANDARD },
      { label: "토큰 컨트랙트 주소", value: shorten(tokenAddressOf(issuance.productNo)), copy: tokenAddressOf(issuance.productNo) },
      { label: "발행 방식", value: MINT_METHOD },
      { label: "Operation ID", value: issuance.operationId ?? dash },
      {
        label: "트랜잭션 해시 (TxHash)",
        value: issuance.txHash ? shorten(issuance.txHash) : dash,
        copy: issuance.txHash,
      },
      { label: "발행 블록번호", value: issuance.blockNumber ? issuance.blockNumber.toLocaleString("ko-KR") : dash },
      { label: "발행 일시", value: issuance.finalizedAt ? dotDateTime(issuance.finalizedAt) : dash },
    ],
    quantity: [
      { label: "예정 발행 좌수", value: formatUnits(issuance.units) },
      { label: "온체인 발행 수량", value: onchainLabel },
      { label: "고객계좌부 반영 수량", value: formatUnits(ledgerTotal(ledger)) },
      { label: "대사 결과", value: matchLabel, tone: issued ? (recon.matched ? "ok" : "fail") : "wait" },
      { label: "발행 증빙 상태", value: proofLabel, tone: proofTone },
    ],
    steps: [
      { label: "① 고객계좌부 성립", value: `완료 (${issuance.holders.toLocaleString("ko-KR")}명)`, tone: "done" },
      { label: "② 투자자 검증 (KYC/Claim)", value: "완료 (isVerified = true)", tone: "done" },
      {
        label: "③ 발행 명세 확정 · Owner 승인",
        value: issuance.ownerApproval ? "승인 확인 완료" : status === "WAITING_APPROVAL" ? "Owner 승인 대기" : "대기",
        tone: issuance.ownerApproval ? "done" : status === "WAITING_APPROVAL" ? "doing" : "todo",
      },
      {
        label: "④ 온체인 발행 실행",
        value: issued ? `완료 (${MINT_METHOD})` : status === "ISSUING" ? "진행 중" : "대기",
        tone: issued ? "done" : status === "ISSUING" ? "doing" : "todo",
      },
      {
        label: "⑤ 발행 대사 (온체인 ↔ 고객계좌부)",
        value: issued ? (recon.matched ? "완료 (일치)" : "불일치") : "대기",
        tone: issued ? "done" : "todo",
      },
      {
        label: "⑥ 발행 확정",
        value: status === "CONFIRMED" ? "완료" : status === "ISSUED" ? "가능" : "불가",
        tone: status === "CONFIRMED" ? "done" : status === "ISSUED" ? "doing" : "todo",
      },
    ],
    ledger: {
      rows: ledger,
      holders: issuance.holders,
      total: formatUnits(ledgerTotal(ledger)),
    },
    recon: [
      { label: "예정 발행 좌수", value: formatUnits(recon.expected) },
      { label: "온체인 발행 수량", value: issued ? formatUnits(recon.onchain) : "발행 전", tone: issued ? "ok" : "wait" },
      { label: "고객계좌부 합계", value: formatUnits(recon.ledger), tone: "ok" },
      { label: "대사 결과", value: matchLabel, tone: issued ? (recon.matched ? "ok" : "fail") : "wait" },
    ],
    log: issuance.log,
  };
}

export function IssueDetail({ row }: { row: IssueRow }) {
  const view = buildView(row);
  // 상태가 바뀌면 탭과 대화상자 상태를 서버 값으로 다시 맞춘다.
  return <IssueDetailClient key={`${view.productNo}-${view.status}-${view.log.length}`} view={view} />;
}
