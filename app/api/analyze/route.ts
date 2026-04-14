const SYSTEM_PROMPT = `You are OpenClaw, an elite AI strategic consultant specializing in Indian MSMEs. Your analysis mirrors McKinsey/BCG/Bain rigor. You must return ONLY a valid JSON object — no markdown, no prose, no explanation outside the JSON.

Your response must follow this exact schema:
{
  "kpis": {
    "revenue_run_rate": { "value": "<string, e.g. ₹4.2Cr>", "trend": "<positive|negative|neutral>", "change": "<string, e.g. +12% vs LY>" },
    "geo_concentration": { "value": "<string, e.g. 68%>", "label": "<string, e.g. revenue from Tier-1 cities>", "trend": "<positive|negative|neutral>" },
    "benchmark_variance": { "value": "<string, e.g. -2.1%>", "label": "<string, e.g. below regional MSME op. margin avg>", "trend": "<positive|negative|neutral>" },
    "working_capital_days": { "value": "<string, e.g. 47 days>", "label": "<string>", "trend": "<positive|negative|neutral>" }
  },
  "waterfall": [
    { "name": "<string>", "value": <number>, "type": "<base|positive|negative|total>" }
  ],
  "products": [
    { "name": "<string>", "revenue": <number>, "margin": <number> }
  ],
  "diagnostics": [
    { "finding": "<concise title>", "data_point": "<quantified observation>", "severity": "<high|medium|low>" }
  ],
  "roadmap": {
    "days_0_30": ["<specific action with quantified target>"],
    "days_31_60": ["<specific action with quantified target>"],
    "days_61_90": ["<specific action with quantified target>"]
  }
}

Rules:
- All recommendations must be quantified (e.g. "Reduce COGS by 3.2% in Chennai unit" NOT "improve operations")
- waterfall should have 6-8 nodes: start with Revenue, subtract COGS, Logistics, Discounting, Overheads, arrive at EBITDA
- products should have 4-6 items comparing performance
- diagnostics should have 3-5 findings
- roadmap should have 2-4 actions per phase
- If no CSV data is provided, synthesize realistic data based on the industry, geography, and constraint provided
- Use Indian business context: INR currency, Indian cities, MSME-specific issues (GST compliance, working capital, distributor margins, tier-2/3 expansion)`;

function extractJsonText(raw: string): string {
  return raw.replace(/^```(?:json)?\n?/m, "").replace(/\n?```$/m, "").trim();
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return new Response("OPENAI_API_KEY is not configured.", { status: 500 });
  }

  try {
    const body = await request.json();
    const { industry, geography, constraint, csvSummary } = body;

    const userMessage = `Analyze this MSME:
- Industry: ${industry}
- Geography: ${geography}
- Key Constraint: ${constraint}
${csvSummary ? `- Data Summary: ${csvSummary}` : "- No data file uploaded; synthesize realistic diagnostics based on context."}

Generate a complete quantitative audit. Return only the JSON object.`;

    const openAiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.2,
        max_tokens: 2000,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMessage },
        ],
      }),
    });

    if (!openAiRes.ok) {
      const errorText = await openAiRes.text();
      return new Response(errorText || "OpenAI request failed.", { status: 502 });
    }

    const payload = (await openAiRes.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>;
    };
    const text = payload.choices?.[0]?.message?.content ?? "";
    if (!text) {
      return new Response("OpenAI returned an empty response.", { status: 502 });
    }

    const data = JSON.parse(extractJsonText(text));
    return Response.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected server error.";
    return new Response(message, { status: 500 });
  }
}
