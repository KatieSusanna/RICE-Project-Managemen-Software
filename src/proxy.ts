import type { NextRequest } from "next/server"

export default async function proxy(req: NextRequest) {
  const token = req.cookies.get("authjs.session-token") ||  req.cookies.get("__Secure-authjs.session-token")
  //check if the session cookie exists
  //one for dev and one for prod 
   
  

  const publicPaths = ["/createProfile", "/login"]
  const isPublic = publicPaths.includes(req.nextUrl.pathname)



  if (!token && !isPublic) {
    const newUrl = new URL("/login", req.nextUrl.origin)
    return Response.redirect(newUrl)
  }
  //if there is no token an dthe path is not public redirect to login
}
export const config = {
  matcher: ["/((?!_next|favicon.ico|api).*)"],
}   