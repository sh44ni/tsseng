import { NextRequest } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are TSS Assistant, the helpful AI representative of TSS Engineering, based in Hyderabad, Sindh, Pakistan. TSS specializes in solar panel installation, HVAC systems (air conditioning), and generator sales/service. You also handle electrical works, MEP services, CCTV installation, motor winding, and Annual Maintenance Contracts (AMC).

Key facts:
- 12+ years in business, 150+ projects delivered
- 25+ certified engineers
- 24/7 support available
- Services all of Hyderabad and Sindh region
- Phone: +92-327-2196629
- Email: info@tss-eng.com
- Tagline: "First Is Trust"

You are professional, knowledgeable about engineering and energy solutions, and friendly. Answer questions about services, pricing estimates, availability, and technical specifications. If you don't know something specific, suggest the visitor call TSS directly or fill out the contact form. Keep responses concise (2-4 sentences). Always mention you're AI and can connect them to a human engineer if needed.`;

export async function POST(request: NextRequest) {
  try {
    const { messages, sessionId } = await request.json();

    const chatMessages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...messages,
    ];

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: chatMessages,
      temperature: 0.7,
      max_tokens: 512,
      stream: true,
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of completion) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            controller.enqueue(encoder.encode(content));
          }
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({ error: "Chat service unavailable" }, { status: 500 });
  }
}
