import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const status = searchParams.get("status");

    let query = supabase.from("orders").select("*");

    if (id) {
      query = query.eq("id", id).single();
      const { data, error } = await query;
      if (error) throw error;
      return NextResponse.json(data);
    }

    if (status && status !== "all") {
      query = query.eq("status", status);
    }

    query = query.order("created_at", { ascending: false });

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const orderData = {
      customer_name: body.customer_name,
      email: body.email,
      phone: body.phone,
      address: body.address,
      city: body.city,
      postal_code: body.postal_code,
      status: "pending",
      total_price: body.total_price,
      items: body.items,
    };

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert([orderData])
      .select()
      .single();

    if (orderError) throw orderError;

    // Create order items
    if (body.items && body.items.length > 0) {
      const orderItems = body.items.map((item: { product_id: string; name: string; quantity: number; price: number }) => ({
        order_id: order.id,
        product_id: item.product_id,
        product_name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) {
        console.error("Error creating order items:", itemsError);
      }
    }

    // Add initial tracking entry
    await supabase.from("order_tracking").insert([
      {
        order_id: order.id,
        status: "pending",
        message: "Order placed successfully",
      },
    ]);

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, message } = body;

    if (!id) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 });
    }

    // Update order status
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();

    if (orderError) throw orderError;

    // Add tracking entry
    const statusMessages: Record<string, string> = {
      paid: "Payment confirmed",
      packed: "Order is being packed",
      shipped: "Order has been shipped",
      out_for_delivery: "Order is out for delivery",
      delivered: "Order has been delivered",
      cancelled: "Order has been cancelled",
    };

    await supabase.from("order_tracking").insert([
      {
        order_id: id,
        status,
        message: message || statusMessages[status] || `Status updated to ${status}`,
      },
    ]);

    return NextResponse.json(order);
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
