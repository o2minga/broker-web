import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, isValidSession } from "@/shared/lib/session";

const LOGIN_PATH = "/login";
// 로그인 전에 "/"로 들어오면 주소는 그대로 두고 이 첫 화면을 보여 준다.
const LANDING_PATH = "/welcome";

export function proxy(request: NextRequest) {
  const cookie = request.cookies.get(SESSION_COOKIE)?.value;
  const loggedIn = isValidSession(cookie);
  const path = request.nextUrl.pathname;

  if (!loggedIn) {
    // 이전 서버에서 발급된 쿠키는 지운다.
    const clean = (response: NextResponse) => {
      if (cookie !== undefined) response.cookies.delete(SESSION_COOKIE);
      return response;
    };
    if (path === "/") return clean(NextResponse.rewrite(new URL(LANDING_PATH, request.url)));
    if (path === LOGIN_PATH || path === LANDING_PATH) return clean(NextResponse.next());
    return clean(NextResponse.redirect(new URL(LOGIN_PATH, request.url)));
  }
  // 로그인한 사람은 "/"(홈)·로그인·첫 화면 주소로 들어오면 업무 현황으로 간다.
  if (path === "/" || path === LOGIN_PATH || path === LANDING_PATH) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|fonts|favicon.ico).*)"],
};
