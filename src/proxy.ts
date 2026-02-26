import type { NextRequest } from "next/server"

export default async function proxy(req: NextRequest) {
  const token = req.cookies.get("authjs.session-token")
   
  

  const publicPaths = ["/createProfile", "/login"]
  const isPublic = publicPaths.includes(req.nextUrl.pathname)

  if (!token && !isPublic) {
    const newUrl = new URL("/login", req.nextUrl.origin)
    return Response.redirect(newUrl)
  }
}
export const config = {
  matcher: ["/((?!_next|favicon.ico|api).*)"],
}   