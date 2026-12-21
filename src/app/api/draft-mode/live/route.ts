import { draftMode } from "next/headers";
import { client } from "../../../../sanity/client";

export async function GET(request: Request) {
  if (!(await draftMode()).isEnabled)
    return new Response("Unauthorized", { status: 401 });
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) return new Response("Preview not configured", { status: 503 });
  const encoder = new TextEncoder();
  let cleanup = () => {};
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let closed = false;
      let subscription: { unsubscribe: () => void } | undefined;
      let timeout: ReturnType<typeof setTimeout>;
      const close = (closeStream = true) => {
        if (closed) return;
        closed = true;
        subscription?.unsubscribe();
        clearTimeout(timeout);
        request.signal.removeEventListener("abort", onAbort);
        if (closeStream) controller.close();
      };
      const onAbort = () => close();
      cleanup = () => close(false);
      subscription = client
        .withConfig({ token, useCdn: false })
        .live.events({ includeDrafts: true })
        .subscribe({
          next(event) {
            if (
              !closed &&
              ["message", "restart", "reconnect"].includes(event.type)
            )
              controller.enqueue(encoder.encode("data: change\n\n"));
          },
          error() {
            close();
          },
        });
      timeout = setTimeout(close, 25000);
      request.signal.addEventListener("abort", onAbort, { once: true });
      if (request.signal.aborted) close();
    },
    cancel() {
      cleanup();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "private, no-store, no-transform",
    },
  });
}
