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
    const text = typeof body?.text === "string" ? body.text.trim() : "";
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const lang =
      body?.lang === "ka" || body?.lang === "ja" ? body.lang : "en";

    if (!text && !title) {
      return NextResponse.json(
        { error: "No content provided to summarize" },
        { status: 400 }
      );
    }

    const languageInstruction =
      lang === "ka"
        ? "Write the summary in natural, clear Georgian."
        : lang === "ja"
        ? "Write the summary in natural, clear Japanese."
        : "Write the summary in natural, clear English.";

    const prompt = [
      "Summarize the following research/article item concisely for the Georgia–Japan Research Association portal.",
      languageInstruction,
      "Keep it to 3-5 clear bullet points or a short, structured summary.",
      title ? `Title: ${title}` : "",
      `Content:\n${text}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    let summary = "";
    let lastError = "Gemini API request failed while generating summary";
    let lastStatus = 502;

    for (const model of MODELS) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errMsg =
          data?.error?.message ||
          "Gemini API request failed while generating summary";
        lastError = errMsg;
        lastStatus = response.status;

        if (isTemporaryOverload(response.status, errMsg)) {
          continue;
        }

        return NextResponse.json({ error: errMsg }, { status: response.status });
      }

      const candidateText =
        data?.candidates?.[0]?.content?.parts
          ?.map((part: { text?: string }) => part?.text || "")
          .join("")
          .trim() || "";

      if (candidateText) {
        summary = candidateText;
        break;
      }

      lastError = "Empty summary returned by Gemini";
      lastStatus = 502;
    }

    if (!summary) {
      return NextResponse.json({ error: lastError }, { status: lastStatus });
    }

    const cleanSummary = summary
      .replace(/\*\*/g, "")
      .replace(/^\s*\*\s+/gm, "• ")
      .replace(/\s+\*\s+/g, "\n• ");

    return NextResponse.json({ summary: cleanSummary });
  } catch (error) {
    console.error("Summarize route error:", error);
    return NextResponse.json(
      { error: "Unexpected error while summarizing content" },
      { status: 500 }
    );
  }
}