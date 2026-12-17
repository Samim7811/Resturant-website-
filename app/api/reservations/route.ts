import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.phone || !body.date || !body.time || !body.guests) {
      return NextResponse.json({ error: "Please complete the required reservation details." }, { status: 400 });
    }
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return NextResponse.json({ error: "Database is not configured yet." }, { status: 503 });
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await supabase.from("reservations").insert({
      customer_name: String(body.name).slice(0,120),
      phone: String(body.phone).slice(0,40),
      email: body.email ? String(body.email).slice(0,160) : null,
      reservation_date: body.date,
      reservation_time: body.time,
      guests: Math.min(20, Math.max(1, Number(body.guests))),
      occasion: body.occasion ? String(body.occasion).slice(0,160) : null,
      status: "pending"
    }).select("id").single();
    if (error) return NextResponse.json({ error: "Could not save reservation." }, { status: 500 });
    return NextResponse.json({ reservation: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}