import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/shared/lib/session";
import {
  AUTH_HEADER,
  AUTH_SCHEME,
  BROKER_PREFIX,
  IDEMPOTENCY_HEADER,
  REQUEST_TIMEOUT_MS,
  backendUrl,
} from "./config";
import { ApiError, BAD_RESPONSE, NOT_CONFIGURED, UNREACHABLE } from "./errors";

type Query = Record<string, string | number | boolean | undefined | null>;

export interface BrokerRequest {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  query?: Query;
  body?: unknown;
  /** 금융 변경 요청의 멱등 키 */
  idempotencyKey?: string;
  /** false면 토큰을 붙이지 않는다. 로그인 호출에서만 쓴다. */
  authenticated?: boolean;
}

interface Envelope<T> {
  data?: T;
  error?: { code?: string; message?: string };
  requestId?: string;
}

function buildUrl(base: string, path: string, query?: Query): string {
  const url = new URL(`${base}${BROKER_PREFIX}${path}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value === undefined || value === null || value === "") continue;
    url.searchParams.set(key, String(value));
  }
  return url.toString();
}

async function readToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value;
}

/**
 * 증권사 웹용 백엔드 API(`/api/v1/broker/...`)를 서버에서 호출한다.
 * 브라우저가 아니라 Next 서버가 대신 호출하므로 토큰이 브라우저 코드에 노출되지 않는다.
 * 성공하면 응답의 `data`를 돌려주고, 실패하면 ApiError를 던진다.
 */
export async function brokerFetch<T>(path: string, request: BrokerRequest = {}): Promise<T> {
  const base = backendUrl();
  if (!base) {
    throw new ApiError(503, NOT_CONFIGURED, "백엔드 주소가 설정되지 않았습니다.");
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (request.body !== undefined) headers["Content-Type"] = "application/json";
  if (request.idempotencyKey) headers[IDEMPOTENCY_HEADER] = request.idempotencyKey;
  if (request.authenticated !== false) {
    const token = await readToken();
    if (!token) throw new ApiError(401, "UNAUTHENTICATED", "로그인이 필요합니다.");
    headers[AUTH_HEADER] = `${AUTH_SCHEME} ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(base, path, request.query), {
      method: request.method ?? "GET",
      headers,
      body: request.body === undefined ? undefined : JSON.stringify(request.body),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new ApiError(503, UNREACHABLE, "서버에 연결할 수 없습니다.");
  }

  if (response.status === 204) return undefined as T;

  let payload: Envelope<T> | null;
  try {
    payload = (await response.json()) as Envelope<T>;
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      payload?.error?.code ?? "UNKNOWN",
      payload?.error?.message ?? "요청을 처리하지 못했습니다.",
      payload?.requestId,
    );
  }
  if (!payload || payload.data === undefined) {
    throw new ApiError(502, BAD_RESPONSE, "서버 응답 형식이 올바르지 않습니다.", payload?.requestId);
  }
  return payload.data;
}
