import { NextResponse, type NextRequest } from "next/server";
import { getProjectBySlug } from "@/lib/projects";

export function proxy(request: NextRequest) {
  // With Cache Components, the page sends a 200 before it knows a project is missing.
  let slug: string;
  try {
    slug = decodeURIComponent(request.nextUrl.pathname.split("/")[2]);
  } catch {
    // A malformed URL can't match a project.
    slug = "";
  }

  if (!getProjectBySlug(slug)) {
    return NextResponse.rewrite(new URL("/project-not-found", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/projects/:slug",
};
