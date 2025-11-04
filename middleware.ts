import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // Allow the request to proceed
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl

        // Public routes that don't require authentication
        const publicRoutes = ["/", "/auth/signin"]
        
        // Check if the route is public
        if (publicRoutes.includes(pathname)) {
          return true
        }

        // For protected routes, require authentication
        if (pathname.startsWith("/dashboard") || 
            pathname.startsWith("/onboarding") || 
            pathname.startsWith("/watchlist") ||
            pathname.startsWith("/api/user") ||
            pathname.startsWith("/api/ratings") ||
            pathname.startsWith("/api/watchlist") ||
            pathname.startsWith("/api/recommendations")) {
          return !!token
        }

        // Allow other routes (like API routes that handle their own auth)
        return true
      },
    },
  }
)

export const config = {
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico|placeholder.svg).*)",
  ],
}

