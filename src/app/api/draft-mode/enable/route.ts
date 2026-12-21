import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "../../../../sanity/client";

export async function GET(request: Request) {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token)
    return new Response(
      "Draft preview needs a server-only Sanity Viewer token. Content editing and publishing still work in Studio.",
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  const { GET: enable } = defineEnableDraftMode({
    client: client.withConfig({ token, useCdn: false }),
  });
  return enable(request);
}
