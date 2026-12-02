// 팀 API 명세서 v2의 공통 계약과 연동 방식을 한곳에 모았다.
// 값이 바뀌면(백엔드 주소, 헤더 이름 등) 이 파일만 고친다.

/** 백엔드 주소. 비어 있으면 백엔드 없이 임시 저장소와 데모 로그인으로 동작한다. */
export function backendUrl(): string | null {
  const url = process.env.BACKEND_API_URL?.trim();
  return url ? url.replace(/\/+$/, "") : null;
}

export function isBackendMode(): boolean {
  return backendUrl() !== null;
}

/** 증권사 웹이 호출하는 API 접두사 (명세: /api/v1/broker) */
export const BROKER_PREFIX = "/api/v1/broker";

/** 인증 헤더. 토큰은 쿠키에 보관하고 호출할 때 헤더로 붙인다. */
export const AUTH_HEADER = "Authorization";
export const AUTH_SCHEME = "Bearer";

/**
 * 멱등 키 헤더 이름. 명세에는 "금융 변경은 멱등 키 적용"이라고만 있고 이름이 없어서
 * 보완제안으로 요청한 상태다. 확정되면 이 값을 고친다.
 */
export const IDEMPOTENCY_HEADER = "Idempotency-Key";

/** 백엔드 응답을 기다리는 최대 시간 */
export const REQUEST_TIMEOUT_MS = 10_000;
