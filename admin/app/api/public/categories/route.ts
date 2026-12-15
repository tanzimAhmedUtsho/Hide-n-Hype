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
    const categories = await listItems("categories");
    const homeCategories = categories
      .filter(category => (category.showOnHome === true || String(category.showOnHome).toLowerCase() === "true")
        && String(category.status ?? "published").toLowerCase() === "published")
      .sort((left, right) => Number(left.sortOrder ?? 0) - Number(right.sortOrder ?? 0))
      .map(({ id, name, collection, path, image, description, countLabel, cardSize, sortOrder }) => ({ id, name, collection, path, image, description, countLabel, cardSize, sortOrder }));
    return publicJson(request, homeCategories);
  } catch {
    return publicJson(request, { error: "Could not load categories." }, 500);
  }
}
