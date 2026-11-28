import { NextRequest, NextResponse } from "next/server";

type OpenAlexWork = {
  id: string;
  title?: string;
  publication_year?: number;
  abstract_inverted_index?: Record<string, number[]>;
  doi?: string;
  authorships?: Array<{
    author?: {
      display_name?: string;
    };
  }>;
};

type CrossRefAuthor = {
  given?: string;
  family?: string;
};

type CrossRefWork = {
  DOI?: string;
  title?: string[] | string;
  published?: { "date-parts"?: number[][] };
  created?: { "date-parts"?: number[][] };
  author?: CrossRefAuthor[];
  abstract?: string;
  URL?: string;
};

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q")?.trim();

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  try {
    const openAlexUrl = `https://api.openalex.org/works?search=${encodeURIComponent(query)}&per-page=10&mailto=barbaregogeshvili@gmail.com`;
    const oaRes = await fetch(openAlexUrl, {
      headers: {
        "User-Agent": "GeorgiaJapanResearchAssociation/1.0 (mailto:barbaregogeshvili@gmail.com)",
      },
      cache: "no-store",
    });

    if (oaRes.ok) {
      const data = await oaRes.json();
      const results = ((data.results || []) as OpenAlexWork[]).map((item) => {
        let abstract = "";
        if (item.abstract_inverted_index) {
          const words: string[] = [];
          for (const [word, positions] of Object.entries(item.abstract_inverted_index)) {
            positions.forEach((pos: number) => {
              words[pos] = word;
            });
          }
          abstract = words.join(" ");
        }

        return {
          id: item.id,
          title: item.title || "Untitled",
          year: item.publication_year || "",
          authors: (item.authorships || [])
            .slice(0, 3)
            .map((auth) => auth.author?.display_name)
            .filter(Boolean)
            .join(", "),
          abstract,
          url: item.doi || item.id,
        };
      });

      return NextResponse.json({ results });
    }

    const crossRefUrl = `https://api.crossref.org/works?query=${encodeURIComponent(query)}&rows=10&mailto=barbaregogeshvili@gmail.com`;
    const crRes = await fetch(crossRefUrl, {
      headers: {
        "User-Agent": "GeorgiaJapanResearchAssociation/1.0 (mailto:barbaregogeshvili@gmail.com)",
      },
      cache: "no-store",
    });

    if (!crRes.ok) {
      return NextResponse.json(
        { error: `Academic search failed (${crRes.status})` },
        { status: crRes.status }
      );
    }

    const crData = await crRes.json();
    const items = (crData.message?.items || []) as CrossRefWork[];

    const results = items.map((item, idx) => ({
      id: item.DOI || `cr-${idx}`,
      title: Array.isArray(item.title) ? item.title[0] : item.title || "Untitled",
      year:
        item.published?.["date-parts"]?.[0]?.[0] ||
        item.created?.["date-parts"]?.[0]?.[0] ||
        "",
      authors: (item.author || [])
        .slice(0, 3)
        .map((person) => [person.given, person.family].filter(Boolean).join(" "))
        .filter(Boolean)
        .join(", "),
      abstract: item.abstract ? item.abstract.replace(/<[^>]*>?/gm, "") : "",
      url: item.URL || (item.DOI ? `https://doi.org/${item.DOI}` : ""),
    }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { error: "Search request failed" },
      { status: 500 }
    );
  }
}
