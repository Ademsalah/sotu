import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function middleware(request) {
  const adminRoutes = ["/dashboard/addproduct", "/dashboard/orders"];
  const currentPath = request.nextUrl.pathname;

  // Retrieve the token from cookies
  const cookieStore = cookies();
  const token = await cookieStore.get("token")?.value;
  if (!token) {
    console.log("No token found, redirecting to sign-in.");
    return NextResponse.redirect(new URL("/client/pages/signin", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET);
    // Verify the token
    const { payload } = await jwtVerify(token, secret);
    const isAdmin = payload.isAdmin;

    // Check if the route requires admin privileges
    if (adminRoutes.includes(currentPath)) {
      if (!isAdmin) {
        console.log("User is not an admin, redirecting to sign-in.");
        return NextResponse.redirect(
          new URL("/client/pages/signin", request.url),
        );
      }
    }
  } catch (error) {
    console.error("JWT verification failed:", error);
    return NextResponse.redirect(new URL("/client/pages/signin", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/client/pages/myaccount/myorder",
    "/client/pages/myaccount/myaddress",
    "/client/pages/myaccount/myprofile",
    "/client/pages/myaccount",
    "/dashboard/orders",
    "/dashboard/addproduct",
  ],
};
