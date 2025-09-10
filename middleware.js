import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

console.log("Clerk publishable key:", process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);


const isProtectedRoute = createRouteMatcher([
    '/dashboard(.*)',
    '/forum(.*)',
  ]);

  export default clerkMiddleware((auth, req) => {
    if (isProtectedRoute(req)) auth().protect();
  });

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};