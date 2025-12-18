import { NextRequest, NextResponse } from "next/server";
import { generateProductSEO } from "@/lib/groq";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const seoData = await generateProductSEO({
      name: body.name,
      description: body.description,
      price: body.price,
      brand: body.brand,
      category: body.category,
      specs: body.specs,
    });

    return NextResponse.json(seoData);
  } catch (error) {
    console.error("Error generating SEO:", error);
    return NextResponse.json(
      { error: "Failed to generate SEO content" },
      { status: 500 }
    );
  }
}
