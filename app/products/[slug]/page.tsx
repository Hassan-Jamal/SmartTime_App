import { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import ProductPageClient from "./ProductPageClient";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount: number;
  stock: number;
  brand: string;
  category: string;
  specs: Record<string, unknown>;
  image: string;
  images: string[];
  colors: string[];
  in_stock: boolean;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string[];
  og_title?: string;
  og_description?: string;
  twitter_title?: string;
  twitter_description?: string;
  seo_description?: string;
  schema_description?: string;
}

async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    return null;
  }

  return data;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | SmartTime Pakistan",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smarttime.pk";
  const productUrl = `${siteUrl}/products/${product.slug}`;
  const productImage = product.image || `${siteUrl}/og-image.jpg`;

  return {
    title: product.meta_title || `${product.name} - Buy Online | SmartTime Pakistan`,
    description: product.meta_description || product.description || `Shop ${product.name} at ₨${product.price.toLocaleString()}. Premium smart watch with advanced features. Free shipping & 2-year warranty.`,
    keywords: product.meta_keywords || ["smart watch", "buy online", product.brand, product.category, "pakistan"],
    openGraph: {
      title: product.og_title || product.name,
      description: product.og_description || product.description,
      type: "website",
      url: productUrl,
      images: [
        {
          url: productImage,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
      siteName: "SmartTime Pakistan",
    },
    twitter: {
      card: "summary_large_image",
      title: product.twitter_title || product.name,
      description: product.twitter_description || product.description,
      images: [productImage],
    },
    alternates: {
      canonical: productUrl,
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smarttime.pk";
  const productUrl = `${siteUrl}/products/${product.slug}`;
  const discountedPrice = product.discount > 0 ? product.price - product.discount : product.price;

  // Product Schema
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.schema_description || product.description,
    image: product.image,
    brand: {
      "@type": "Brand",
      name: product.brand || "SmartTime",
    },
    category: product.category || "Smart Watch",
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "PKR",
      price: discountedPrice,
      availability: product.in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "SmartTime Pakistan",
      },
      priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      reviewCount: "24",
    },
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Smart Watches",
        item: `${siteUrl}/collection`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category || "Watches",
        item: `${siteUrl}/collection?category=${product.category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductPageClient product={product} />
    </>
  );
}
