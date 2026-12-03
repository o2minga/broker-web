"use server";

import { revalidatePath } from "next/cache";
import { currentUser } from "@/features/portal/data";
import { SESSION_EXPIRED_MESSAGE, hasValidSession } from "@/shared/lib/auth";
import {
  IssuanceRuleError,
  confirmIssuance,
  finalizeIssuance,
  lockIssuanceManifest,
  registerIssuanceApproval,
} from "./store";
import type { ActionResult } from "./types";

async function run(mutate: (nowIso: string) => void): Promise<ActionResult> {
  if (!(await hasValidSession())) return { ok: false, message: SESSION_EXPIRED_MESSAGE };
  try {
    mutate(new Date().toISOString());
  } catch (error) {
    if (error instanceof IssuanceRuleError) return { ok: false, message: error.message };
    throw error;
  }
  revalidatePath("/token-issuance");
  return { ok: true };
}

export async function lockIssuanceManifestAction(productNo: string): Promise<ActionResult> {
  return run((now) => lockIssuanceManifest(productNo, currentUser.name, now));
}

export async function registerOwnerApprovalAction(productNo: string, txHash: string): Promise<ActionResult> {
  return run((now) => registerIssuanceApproval(productNo, txHash, currentUser.name, now));
}

export async function finalizeIssuanceAction(productNo: string): Promise<ActionResult> {
  return run((now) => finalizeIssuance(productNo, currentUser.name, now));
}

export async function confirmIssuanceAction(productNo: string): Promise<ActionResult> {
  return run((now) => confirmIssuance(productNo, currentUser.name, now));
}
