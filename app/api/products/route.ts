import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { generateProductSEO } from "@/lib/groq";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const slug = searchParams.get("slug");
    const brand = searchParams.get("brand");
    const limit = searchParams.get("limit");

    let query = supabase.from("products").select("*");

    if (slug) {
      query = query.eq("slug", slug).single();
      const { data, error } = await query;
      if (error) {
        console.error("Error fetching product by slug:", error);
        return NextResponse.json(null);
      }
      return NextResponse.json(data);
    }

    if (category && category !== "all") {
      query = query.eq("category", category);
    }

    if (brand && brand !== "all") {
      query = query.eq("brand", brand);
    }

    if (limit) {
      query = query.limit(parseInt(limit));
    }

    query = query.order("created_at", { ascending: false });

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching products:", error);
      // Return empty array if table doesn't exist yet
      return NextResponse.json([]);
    }

    return NextResponse.json(data || []);
  } catch (error) {
    console.error("Error fetching products:", error);
    // Return empty array on error so UI doesn't break
    return NextResponse.json([]);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Generate SEO content if not provided
    let seoData = {};
    if (!body.meta_title || !body.meta_description) {
      try {
        const generatedSEO = await generateProductSEO({
          name: body.name,
          description: body.description,
          price: body.price,
          brand: body.brand,
          category: body.category,
          specs: body.specs,
        });

        seoData = {
          meta_title: generatedSEO.metaTitle,
          meta_description: generatedSEO.metaDescription,
          meta_keywords: generatedSEO.metaKeywords,
          og_title: generatedSEO.ogTitle,
          og_description: generatedSEO.ogDescription,
          twitter_title: generatedSEO.twitterTitle,
          twitter_description: generatedSEO.twitterDescription,
          seo_title: generatedSEO.seoTitle,
          seo_description: generatedSEO.seoDescription,
          schema_description: generatedSEO.schemaDescription,
        };
      } catch (seoError) {
        console.error("SEO generation failed:", seoError);
      }
    }

    const productData = {
      name: body.name,
      slug: body.slug,
      description: body.description,
      price: body.price,
      discount: body.discount || 0,
      stock: body.stock || 0,
      brand: body.brand || "SmartTime",
      category: body.category || "fitness",
      specs: body.specs || {},
      image: body.image,
      images: body.images || (body.image ? [body.image] : []),
      colors: body.colors || ["Black"],
      in_stock: body.stock > 0,
      ...seoData,
      ...body.meta_title && { meta_title: body.meta_title },
      ...body.meta_description && { meta_description: body.meta_description },
      ...body.meta_keywords && { meta_keywords: body.meta_keywords },
      ...body.og_title && { og_title: body.og_title },
      ...body.og_description && { og_description: body.og_description },
    };

    const { data, error } = await supabase
      .from("products")
      .insert([productData])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const productData = {
      name: updateData.name,
      slug: updateData.slug,
      description: updateData.description,
      price: updateData.price,
      discount: updateData.discount || 0,
      stock: updateData.stock || 0,
      brand: updateData.brand,
      category: updateData.category,
      specs: updateData.specs || {},
      image: updateData.image,
      images: updateData.images || (updateData.image ? [updateData.image] : []),
      colors: updateData.colors || ["Black"],
      in_stock: updateData.stock > 0,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("products")
      .update(productData)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
