import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BackendURL = process.env.NEXT_PUBLIC_BACKEND_URL;

const buildTargetUrl = (pathSegments: string[], search: string): string | null => {
  if (!BackendURL) return null;
  const base = BackendURL.endsWith("/") ? BackendURL : `${BackendURL}/`;
  const joined = `attendance/${pathSegments.join("/")}`;
  const url = new URL(joined, base);
  if (search) url.search = search;
  return url.toString();
};

async function forwardRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const targetUrl = buildTargetUrl(path, req.nextUrl.search);

  if (!targetUrl) {
    return NextResponse.json(
      { success: false, message: "Backend URL is not configured" },
      { status: 500 }
    );
  }

  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const headers = new Headers();
  if (cookieHeader) headers.set("Cookie", cookieHeader);
  headers.set("Content-Type", "application/json");

  const init: RequestInit = {
    method: req.method,
    headers,
    cache: "no-store",
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    const bodyText = await req.text();
    if (bodyText) init.body = bodyText;
  }

  try {
    const upstream = await fetch(targetUrl, init);
    const data = await upstream.json().catch(() => ({
      success: false,
      message: "Invalid response from attendance server",
    }));

    return NextResponse.json(data, { status: upstream.status });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Network error",
      },
      { status: 502 }
    );
  }
}

export const GET = forwardRequest;
export const POST = forwardRequest;
export const PATCH = forwardRequest;
export const PUT = forwardRequest;
export const DELETE = forwardRequest;
