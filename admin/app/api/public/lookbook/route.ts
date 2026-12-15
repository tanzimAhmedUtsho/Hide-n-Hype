import { NextRequest } from "next/server";
import { listItems } from "@/lib/store";
import { isOriginAllowed, preflight, publicJson } from "@/lib/cors";

export const runtime = "nodejs";

export function OPTIONS(request: NextRequest) {
  return preflight(request);
}

export async function GET(request: NextRequest) {
  if (!isOriginAllowed(request)) return publicJson(request, { error: "Origin not allowed." }, 403);
  try {
    const lookbook = await listItems("lookbook");
    const published = lookbook
      .filter(item => String(item.status ?? "published").toLowerCase() === "published")
      .sort((left, right) => Number(left.sortOrder ?? 0) - Number(right.sortOrder ?? 0))
      .map(({ id, title, slug, image, alt, season, sortOrder, layout }) => ({ id, title, slug, image, alt, season, sortOrder, layout }));
    return publicJson(request, published);
  } catch {
    return publicJson(request, { error: "Could not load lookbook items." }, 500);
  }
}
