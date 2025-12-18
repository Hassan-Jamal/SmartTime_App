import { NextRequest, NextResponse } from "next/server";
import { generateProductDescription } from "@/lib/groq";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const description = await generateProductDescription({
      name: body.name,
      description: body.description,
      price: body.price || 0,
      brand: body.brand,
      category: body.category,
      specs: body.specs,
    });

    return NextResponse.json({ description });
  } catch (error) {
    console.error("Error generating description:", error);
    return NextResponse.json(
      { error: "Failed to generate description" },
      { status: 500 }
    );
  }
}
