import { NextResponse, type NextRequest } from "next/server";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { COOKIE_NAME, verifySession } from "@/lib/auth/session";

// Private evidence lives OUTSIDE /public. Defence in depth: the proxy already requires a session,
// and this handler re-verifies it, blocks traversal and restricts file types.
const ROOT = path.resolve(process.cwd(), "research", "evidence");
const TYPES: Record<string, string> = {
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".pdf": "application/pdf", ".txt": "text/plain; charset=utf-8", ".csv": "text/csv; charset=utf-8",
};

export async function GET(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  if (!verifySession(req.cookies.get(COOKIE_NAME)?.value)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { path: segs } = await ctx.params;
  const rel = segs.map(decodeURIComponent).join("/");
  const abs = path.resolve(ROOT, rel);
  const type = TYPES[path.extname(abs).toLowerCase()];
  if (!abs.startsWith(ROOT + path.sep) || !type || rel.includes("\0")) return NextResponse.json({ error: "not found" }, { status: 404 });
  try {
    if (!(await stat(abs)).isFile()) throw new Error("nf");
    const buf = await readFile(abs);
    return new NextResponse(new Uint8Array(buf), {
      headers: { "Content-Type": type, "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow, noarchive", "Content-Disposition": "inline", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}
