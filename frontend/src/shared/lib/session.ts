import { isBackendMode } from "@/shared/api/config";

export const SESSION_COOKIE = "portal_session";

// 데모용 고정 세션 토큰. 백엔드 주소(BACKEND_API_URL)가 없을 때만 쓴다.
// 서버를 재시작해도 값이 같아서 로그인이 유지된다.
// 운영에서는 PORTAL_SESSION_TOKEN 환경 변수로 바꿔 쓸 수 있다.
export const SESSION_TOKEN =
  process.env.PORTAL_SESSION_TOKEN ?? "portal-demo-session-v1";

/**
 * 쿠키 값이 로그인 상태인지 본다.
 * 백엔드 연동 모드에서는 쿠키에 백엔드가 준 accessToken이 들어 있고,
 * 토큰이 맞는지는 백엔드가 판단한다(만료되면 쿠키가 사라지고, 401이면 다시 로그인한다).
 */
export function isValidSession(value: string | undefined): boolean {
  if (isBackendMode()) return Boolean(value);
  return value === SESSION_TOKEN;
}
