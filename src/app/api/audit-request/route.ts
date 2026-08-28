import { NextResponse } from "next/server";
import {
  forwardAuditRequestToCrm,
  parseAuditRequestBody,
} from "@/lib/audit-request";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Некорректный формат запроса" },
      { status: 400 }
    );
  }

  const parsed = parseAuditRequestBody(body);

  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const result = await forwardAuditRequestToCrm(parsed.data);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ ok: true, id: result.id });
}
