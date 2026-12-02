import type { HealthResponse } from "@/types/health";

export function GET() {
  const response = {
    status: "ok",
    application: "sibau-unfiltered",
  } satisfies HealthResponse;

  return Response.json(response, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}
