/** 백엔드가 준 오류 또는 호출 자체의 실패. 명세: {"error":{code,message},"requestId"} */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly requestId?: string;

  constructor(status: number, code: string, message: string, requestId?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.requestId = requestId;
  }

  /** 토큰이 없거나 만료되어 다시 로그인해야 하는 경우 (401) */
  get isUnauthenticated(): boolean {
    return this.status === 401;
  }

  /** 백엔드에 닿지 못했거나 일시 장애 (연결 실패, 시간 초과, 503) */
  get isUnavailable(): boolean {
    return this.status === 503;
  }
}

export const NOT_CONFIGURED = "BACKEND_NOT_CONFIGURED";
export const UNREACHABLE = "BACKEND_UNREACHABLE";
export const BAD_RESPONSE = "BACKEND_BAD_RESPONSE";

/** 화면에 보여 줄 문구. 백엔드 메시지가 있으면 그대로 쓴다. */
export function messageOf(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.isUnavailable) return "서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.";
    return error.message;
  }
  return "처리 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.";
}
