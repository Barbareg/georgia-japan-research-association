import { NextRequest, NextResponse } from "next/server";

type IncomingMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "The AI assistant is not configured yet. Add GEMINI_API_KEY to Vercel Environment Variables." }, { status: 503 });
    }

    const body = await req.json();
    const messages = body.messages as IncomingMessage[] | undefined;
    const language = body.language === "ka" ? "Georgian" : body.language === "ja" ? "Japanese" : "English";

    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) {
      return NextResponse.json({ error: "Please send between 1 and 12 messages." }, { status: 400 });
    }

    const contents = messages.map((message) => {
      if (!message || !["user", "assistant"].includes(message.role) || typeof message.content !== "string" || message.content.length > 3000) {
        throw new Error("Invalid message format.");
      }
      return { role: message.role === "assistant" ? "model" : "user", parts: [{ text: message.content }] };
    });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: `You are the academic AI assistant for the Georgia–Japan Research Association. Answer clearly and helpfully in ${language}. Focus on academic research, Georgia, Japan, cultural exchange, and how to use this website. Be honest when uncertain and never invent citations or research findings. Keep answers concise and educational.` }],
          },
          contents,
          generationConfig: { temperature: 0.5, maxOutputTokens: 700 },
        }),
      }
    );

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return NextResponse.json({ error: data?.error?.message || "The AI service could not complete the request." }, { status: response.status });
    }

    const reply = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
    if (!reply) return NextResponse.json({ error: "The AI service returned an empty response." }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Assistant API error:", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Assistant request failed." }, { status: 500 });
  }
}
