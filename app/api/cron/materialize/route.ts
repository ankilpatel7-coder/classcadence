import { NextResponse } from "next/server";
import { materializeSessions } from "@/app/tenant/today/actions";
import { MATERIALIZE_HORIZON_DAYS } from "@/lib/scheduling";

// Reliable backstop for the Inngest materialize-daily cron: Vercel's own
// Cron Jobs feature calls this directly (no third-party sync to go stale).
// Vercel automatically sends `Authorization: Bearer ${CRON_SECRET}` for
// invocations it triggers — set CRON_SECRET in the Vercel project's env vars
// to enable this. Idempotent (same upserts as the admin "Force refresh"
// button), so running alongside Inngest's cron is harmless either way.
export async function GET(req: Request) {
  const auth = req.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await materializeSessions(MATERIALIZE_HORIZON_DAYS);
  return NextResponse.json(result, { status: result.error ? 500 : 200 });
}
