import type { NextRequest } from "next/server"

export default async function proxy(req: NextRequest) {
  const token = req.cookies.get("authjs.session-token")
   
  const isLogin = req.nextUrl.pathname === "/login"

  if (!token && !isLogin) {
    const newUrl = new URL("/login", req.nextUrl.origin)
    return Response.redirect(newUrl)
  }
}
export const config = {
  matcher: ["/((?!_next|favicon.ico|api).*)"],
}   