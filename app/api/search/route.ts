import { NextResponse } from "next/server";
import { searchLeads } from "../../../lib/scraper";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "Restaurante";
  const location = searchParams.get("location") || "Valledupar, Cesar";

  try {
    const leads = await searchLeads(query, location);
    return NextResponse.json({ leads });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}