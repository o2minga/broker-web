"use server";

import { revalidatePath } from "next/cache";
import { currentUser } from "@/features/portal/data";
import { SESSION_EXPIRED_MESSAGE, hasValidSession } from "@/shared/lib/auth";
import { ListingRuleError, restrictTrading, resumeTrading } from "./store";
import type { ActionResult } from "./types";

async function run(mutate: (nowIso: string) => void): Promise<ActionResult> {
  if (!(await hasValidSession())) return { ok: false, message: SESSION_EXPIRED_MESSAGE };
  try {
    mutate(new Date().toISOString());
  } catch (error) {
    if (error instanceof ListingRuleError) return { ok: false, message: error.message };
    throw error;
  }
  revalidatePath("/listings");
  return { ok: true };
}

export async function restrictTradingAction(code: string, reason: string): Promise<ActionResult> {
  return run((now) => restrictTrading(code, reason, currentUser.name, now));
}

export async function resumeTradingAction(code: string): Promise<ActionResult> {
  return run((now) => resumeTrading(code, currentUser.name, now));
}
