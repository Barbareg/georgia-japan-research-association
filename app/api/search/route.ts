import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() || "";
  if (q.length < 2) {
    return NextResponse.json({ error: "Query too short" }, { status: 400 });
  }
  try {
    const res = await fetch(`https://api.openalex.org/works?search=${encodeURIComponent(q)}&per-page=10`);
    if (!res.ok) {
      return NextResponse.json({ error: "OpenAlex request failed" }, { status: res.status });
    }
    const data = await res.json();
    const results = (Array.isArray(data?.results) ? data.results : []).map((work) => ({
      id: work.id,
      title: work.title || "Untitled",
      authors: work.authorships?.map((a) => a?.author?.display_name).filter(Boolean).join(", ") || "Unknown author",
      year: work.publication_year || "",
      link: work.primary_location?.landing_page_url || work.id || "",
    }));
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: "Failed to fetch from OpenAlex" }, { status: 500 });
  }
}
