import { NextRequest, NextResponse } from "next/server";

const MODELS = ["gemini-3.8-flash"];

function isTemporaryOverload(status: number, message = "") {
  const lower = message.toLowerCase();
  return (
    status === 429 ||
    status === 503 ||
    lower.includes("high demand") ||
    lower.includes("overloaded") ||
    lower.includes("unavailable")
  );
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { title, authors, year, abstract, language } = body;

    if (!title && !abstract) {
      return NextResponse.json(
        { error: "Article title or abstract is required" },
        { status: 400 }
      );
    }

    const targetLang =
      language === "ka" ? "Georgian" : language === "ja" ? "Japanese" : "English";

    const prompt = `Summarize this academic article in ${targetLang} in 3-4 concise bullet points (focus on main objective, methodology, and key findings):\n\nTitle: ${title}\nAuthors: ${authors || "Unknown"}\nYear: ${year || "N/A"}\nAbstract: ${abstract || "No abstract provided."}`;

    for (const model of MODELS) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const summary =
          data.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Could not generate summary.";
        return NextResponse.json({ summary });
      }

      const errData = await response.json().catch(() => ({}));
      const errMsg = errData?.error?.message || response.statusText;
      if (!isTemporaryOverload(response.status, errMsg)) {
        return NextResponse.json(
          { error: errMsg || "Gemini API error" },
          { status: response.status }
        );
      }
    }

    return NextResponse.json(
      { error: "Gemini service is temporarily overloaded. Please try again." },
      { status: 503 }
    );
  } catch (error) {
    console.error("Summarize error:", error);
    return NextResponse.json(
      { error: "Failed to summarize article" },
      { status: 500 }
    );
  }
}