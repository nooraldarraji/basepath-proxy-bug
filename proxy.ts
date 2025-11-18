import { NextRequest } from "next/server";

export default async function proxy(req: NextRequest) {
  const url = new URL(req.nextUrl);
  console.log(url);
  console.log("RAN PROXY");
}

export const config = {
  matcher: [
    "/",
    "/(en-us|ar-iq)/:path*",
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).)*",
  ],
};
