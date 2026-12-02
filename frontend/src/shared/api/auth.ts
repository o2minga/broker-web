import { brokerFetch } from "./client";

/** API-113 응답 */
export interface LoginResult {
  accessToken: string;
  expiresAt: string;
}

/** API-113 증권사 로그인. 토큰 없이 호출한다. */
export function loginBroker(loginId: string, password: string): Promise<LoginResult> {
  return brokerFetch<LoginResult>("/auth/login", {
    method: "POST",
    body: { loginId, password },
    authenticated: false,
  });
}

/** API-114 증권사 로그아웃. 응답 본문은 없다(204). */
export function logoutBroker(): Promise<void> {
  return brokerFetch<void>("/auth/logout", { method: "POST" });
}
