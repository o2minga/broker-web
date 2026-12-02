import { NextResponse } from "next/server";
import { loginBroker } from "@/shared/api/auth";
import { isBackendMode } from "@/shared/api/config";
import { ApiError } from "@/shared/api/errors";
import { problem } from "@/shared/lib/problem";
import { SESSION_COOKIE, SESSION_TOKEN } from "@/shared/lib/session";

const DEMO_EMPLOYEE_ID = "admin";
const DEMO_PASSWORD = "1234";
const INSTANCE = "/api/auth/login";

interface LoginRequest {
  employeeId?: unknown;
  password?: unknown;
}

function sessionResponse(value: string, expiresAt?: Date) {
  const response = new NextResponse(null, { status: 204 });
  response.cookies.set({
    name: SESSION_COOKIE,
    value,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(expiresAt ? { expires: expiresAt } : {}),
  });
  return response;
}

export async function POST(request: Request) {
  let body: LoginRequest;
  try {
    body = (await request.json()) as LoginRequest;
  } catch {
    return problem(400, "요청 형식이 올바르지 않습니다.", INSTANCE, "AUTH-001");
  }

  const { employeeId, password } = body;
  if (typeof employeeId !== "string" || typeof password !== "string") {
    return problem(400, "직원 ID와 비밀번호를 입력해 주세요.", INSTANCE, "AUTH-001");
  }

  if (!isBackendMode()) {
    if (employeeId.trim() !== DEMO_EMPLOYEE_ID || password !== DEMO_PASSWORD) {
      return problem(401, "직원 ID 또는 비밀번호가 올바르지 않습니다.", INSTANCE, "AUTH-002");
    }
    return sessionResponse(SESSION_TOKEN);
  }

  try {
    const { accessToken, expiresAt } = await loginBroker(employeeId.trim(), password);
    const expires = new Date(expiresAt);
    return sessionResponse(accessToken, Number.isNaN(expires.getTime()) ? undefined : expires);
  } catch (error) {
    if (error instanceof ApiError && error.isUnavailable) {
      return problem(503, "서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.", INSTANCE, "AUTH-003");
    }
    // 계정 정보가 틀린 경우와 비활성 계정을 화면에서 구분해 알려 주지 않는다.
    return problem(401, "직원 ID 또는 비밀번호가 올바르지 않습니다.", INSTANCE, "AUTH-002");
  }
}
