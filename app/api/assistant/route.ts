import { NextRequest, NextResponse } from "next/server";

type IncomingMessage = { role: "user" | "assistant"; content: string };

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "The AI assistant is not configured yet. Add GEMINI_API_KEY to Vercel Environment Variables." },
        { status: 503 }
      );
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
      return {
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.content }],
      };
    });

    const requestBody = {
      systemInstruction: {
        parts: [{
          text: `You are the academic AI assistant for the Georgia–Japan Research Association. Answer clearly and helpfully in ${language}. Focus on academic research, Georgia, Japan, cultural exchange, and how to use this website. Be honest when uncertain and never invent citations or research findings. Keep answers concise and educational.`,
        }],
      },
      contents,
      generationConfig: { temperature: 0.5, maxOutputTokens: 700 },
    };

    // Try the primary model, then a lighter fallback if the service is busy.
    const models = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];
    let lastError = "The AI service is temporarily unavailable.";

    for (const model of models) {
      for (let attempt = 0; attempt < 2; attempt++) {
        let response: Response;
        try {
          response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey,
              },
              body: JSON.stringify(requestBody),
              cache: "no-store",
            }
          );
        } catch {
          lastError = "Could not connect to the AI service. Please try again.";
          if (attempt === 0) {
            await sleep(700);
            continue;
          }
          break;
        }

        const data = await response.json().catch(() => ({}));
        if (response.ok) {
          const reply = data.candidates?.[0]?.content?.parts
            ?.map((part: { text?: string }) => part.text || "")
            .join("")
            .trim();

          if (reply) return NextResponse.json({ reply });
          lastError = "The AI service returned an empty response.";
          break;
        }

        lastError = data?.error?.message || "The AI service could not complete the request.";
        const temporary = [429, 500, 502, 503, 504].includes(response.status);

        if (!temporary) {
          return NextResponse.json({ error: lastError }, { status: response.status });
        }

        if (attempt === 0) {
          await sleep(700);
          continue;
        }
        break;
      }
    }

    return NextResponse.json(
      { error: "The AI service is busy right now. Please try again in a little while. " + lastError },
      { status: 503 }
    );
  } catch (error) {
    console.error("Assistant API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Assistant request failed." },
      { status: 500 }
    );
  }
}
