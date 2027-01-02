import type { APIRoute } from "astro";
import { getLiveHeadlines } from "../../lib/liveNews";

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const payload = await getLiveHeadlines();
    return new Response(JSON.stringify({ ok: true, ...payload }), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, s-maxage=720, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        items: [],
        error: error instanceof Error ? error.message : "Live feed unavailable",
      }),
      {
        status: 503,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }
};
