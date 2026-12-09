import { NextResponse } from "next/server";
import { checkBasicAuth, challenge } from "./lib/basicauth";

// Sends "WWW-Authenticate: Basic" so the browser asks for a username and password 
// before showing the home page and the admin routes. Remove "/" from the matcher to make the home page public again.
export function middleware(request) {
  if (checkBasicAuth(request.headers.get("authorization"))) return NextResponse.next();
  return challenge();
}

export const config = { matcher: ["/", "/clients/:path*", "/api/clients/:path*"] };
