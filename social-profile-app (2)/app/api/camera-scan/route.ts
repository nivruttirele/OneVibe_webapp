import { NextResponse } from "next/server"

// Helper: Parse the model output into a strict 16-bit binary string
function extractBinary16(text: string): string | null {
  const match = text.match(/[01]{16}/)
  return match ? match[0] : null
}

// Helper: Convert binary string to int (row-major, top-left is first bit)
function binaryStringToInt(binary: string): number {
  if (!/^[01]{16}$/.test(binary)) throw new Error("Invalid 16-bit binary string")
  return parseInt(binary, 2)
}

export async function POST(req: Request) {
  try {
    const { imageDataUrl } = (await req.json()) as { imageDataUrl?: string }
    if (!imageDataUrl || !imageDataUrl.startsWith("data:")) {
      return NextResponse.json({ error: "imageDataUrl data URL required" }, { status: 400 })
    }

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY
    if (!OPENAI_API_KEY) {
      return NextResponse.json({ error: "Missing OPENAI_API_KEY" }, { status: 500 })
    }

    const prompt = [
      "You are an image parser. The image contains a 4x4 grid of cells.",
      "Each cell is either dark/filled (black) or blank/white.",
      "Decide each cell's value robustly, ignoring borders and background.",
      "Return ONLY a 16-character binary string, row-major from top-left to bottom-right,",
      "with '1' for black/dark and '0' for white/blank. No other text.",
    ].join(" ")

    // Call OpenAI Vision-capable model
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0,
        max_tokens: 32,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: imageDataUrl } },
            ],
          },
        ],
      }),
    })

    if (!openaiRes.ok) {
      const err = await openaiRes.text()
      return NextResponse.json({ error: "OpenAI request failed", detail: err }, { status: 502 })
    }

    const openaiJson = (await openaiRes.json()) as any
    const content: string = openaiJson?.choices?.[0]?.message?.content ?? ""
    const binary16 = extractBinary16(content || "")
    if (!binary16) {
      return NextResponse.json(
        { error: "Failed to parse 16-bit binary from model output", modelOutput: content },
        { status: 422 },
      )
    }

    const keyInt = binaryStringToInt(binary16)

    // Attempt Supabase lookup (dynamic import to avoid hard dependency if not installed)
    let profile: any = null
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (supabaseUrl && supabaseKey) {
        const supabaseModule = await import("@supabase/supabase-js")
        const supabase = supabaseModule.createClient(supabaseUrl, supabaseKey)
        // Adjust table/column names as per your schema
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("scan_key", keyInt)
          .maybeSingle()

        if (!error && data) {
          profile = data
        }
      }
    } catch (e) {
      // Ignore Supabase errors; we'll just return key info
    }

    return NextResponse.json({ keyBinary: binary16, keyInt, profile })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Unknown error" }, { status: 500 })
  }
}
