import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.customer_name || !body.phone || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Name, phone and at least one item are required." }, { status: 400 });
    }
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return NextResponse.json({ error: "Database is not configured yet." }, { status: 503 });
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await supabase.from("orders").insert({
      customer_name: String(body.customer_name).slice(0,120),
      phone: String(body.phone).slice(0,40),
      email: body.email ? String(body.email).slice(0,160) : null,
      order_type: ["Pickup","Delivery","Dine-in"].includes(body.order_type) ? body.order_type : "Pickup",
      delivery_address: body.delivery_address ? String(body.delivery_address).slice(0,500) : null,
      notes: body.notes ? String(body.notes).slice(0,1000) : null,
      items: body.items,
      subtotal: Number(body.subtotal),
      total: Number(body.total ?? body.subtotal),
      status: "pending"
    }).select("id").single();
    if (error) return NextResponse.json({ error: "Could not save order." }, { status: 500 });
    return NextResponse.json({ order: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}