export const dynamic = "force-dynamic";

/* The site runs fully on mock data; the database is optional.
   The DB module is imported lazily so builds don't fail when DATABASE_URL is unset. */
export async function GET() {
  if (!process.env.DATABASE_URL) {
    return Response.json({ ok: true, db: "not-configured" });
  }
  try {
    const [{ db }, { sql }] = await Promise.all([import("@/db"), import("drizzle-orm")]);
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, db: "connected" });
  } catch {
    return Response.json({ ok: false, db: "error" }, { status: 500 });
  }
}
