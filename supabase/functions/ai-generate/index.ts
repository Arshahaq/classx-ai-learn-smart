// Generate structured study notes from real uploaded content
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { content, title, subject, kind } = await req.json();
    if (!content || typeof content !== "string" || content.trim().length < 20) {
      return new Response(JSON.stringify({ error: "Content too short to summarize." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY missing");

    // Truncate very long inputs to keep within token budget
    const text = content.slice(0, 20000);

    const systemPrompt = `You are an academic assistant. You will be given the raw ${kind === "lecture" ? "lecture transcript" : "notes/document text"} for a class titled "${title}" in subject "${subject}". Generate structured study material STRICTLY based on this content. Do not invent facts. If the content is too sparse, say so honestly inside the summary field.`;

    const resp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Source content:\n\n${text}` },
        ],
        tools: [{
          type: "function",
          function: {
            name: "emit_study_material",
            description: "Return structured study material grounded in the source content",
            parameters: {
              type: "object",
              properties: {
                summary: { type: "string", description: "5-10 sentence summary covering only what the source says" },
                keyPoints: { type: "array", items: { type: "string" }, description: "5-8 bullet points of key concepts from the source" },
                importantQuestions: { type: "array", items: { type: "string" }, description: "4-6 exam-style questions answerable from the source" },
              },
              required: ["summary", "keyPoints", "importantQuestions"],
              additionalProperties: false,
            },
          },
        }],
        tool_choice: { type: "function", function: { name: "emit_study_material" } },
      }),
    });

    if (!resp.ok) {
      if (resp.status === 429) return new Response(JSON.stringify({ error: "Rate limit. Try again shortly." }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      if (resp.status === 402) return new Response(JSON.stringify({ error: "AI credits exhausted. Add funds in Workspace > Usage." }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      const t = await resp.text();
      console.error("AI gateway error:", resp.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const data = await resp.json();
    const args = data.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments;
    if (!args) throw new Error("No structured response from model");
    const parsed = JSON.parse(args);

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("ai-generate error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
