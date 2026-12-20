// Mainely 3D Lab: forwards a design request to the Claude API and streams the answer back.
// Needs the environment variable ANTHROPIC_API_KEY (set it in Netlify, never in this file).
// Optional: LAB_MODEL to choose a different Claude model.




const MAX_PROMPT = 20000;      // characters
const MAX_IMAGE = 3_000_000;   // base64 characters (about 2 MB)

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  const key = Netlify.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "not_configured" }, 503);

  // Only accept calls coming from this website.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(req.url).host) return json({ error: "forbidden" }, 403);

  let body;
  try { body = await req.json(); } catch { return json({ error: "bad_request" }, 400); }

  const prompt = String(body.prompt || "").slice(0, MAX_PROMPT);
  if (!prompt) return json({ error: "bad_request" }, 400);

  const content = [];
  if (typeof body.image === "string" && body.image.length < MAX_IMAGE) {
    const mediaType = ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(body.mediaType) ? body.mediaType : "image/jpeg";
    content.push({ type: "image", source: { type: "base64", media_type: mediaType, data: body.image } });
  }
  content.push({ type: "text", text: prompt });

  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: Netlify.env.get("LAB_MODEL") || "claude-sonnet-5-5",
      max_tokens: 8000,
      stream: true,
      messages: [{ role: "user", content }],
    }),
  });

  if (!upstream.ok) {
    const detail = await upstream.text();
    console.log("Claude API error", upstream.status, detail);
    // Pass back the Anthropic status code (401 = bad key, 400 = often low credit, 404 = unknown model) to help troubleshooting.
    let reason = "";
    try { reason = JSON.parse(detail)?.error?.type || ""; } catch {}
    return json({ error: upstream.status === 429 ? "rate_limited" : "upstream", status: upstream.status, reason }, upstream.status === 429 ? 429 : 502);
  }

  // Stream the server-sent events straight through to the page.
  return new Response(upstream.body, {
    headers: { "content-type": "text/event-stream", "cache-control": "no-store" },
  });
};

const json = (obj, status) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });

export const config = { path: "/api/lab" };


