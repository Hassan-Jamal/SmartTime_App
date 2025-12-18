import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

interface SEOData {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  seoTitle: string;
  seoDescription: string;
  schemaDescription: string;
}

interface ProductInfo {
  name: string;
  description?: string;
  price: number;
  brand?: string;
  category?: string;
  specs?: Record<string, unknown>;
}

export async function generateProductSEO(product: ProductInfo): Promise<SEOData> {
  const specsText = product.specs
    ? Object.entries(product.specs)
        .map(([key, value]) => `${key}: ${value}`)
        .join(", ")
    : "";

  const prompt = `You are an SEO expert for SmartTime, a premium smart watch ecommerce store in Pakistan.

Generate comprehensive SEO content for this smart watch product:

Product Name: ${product.name}
Brand: ${product.brand || "SmartTime"}
Category: ${product.category || "Smart Watch"}
Price: ₨${product.price.toLocaleString()}
Specifications: ${specsText}
Description: ${product.description || "Premium smart watch with advanced features"}

Generate a JSON object with these exact fields:
{
  "metaTitle": "SEO-optimized title (max 60 chars, include brand, product name, 'Buy in Pakistan')",
  "metaDescription": "Compelling description (max 160 chars, include key specs, price, shipping info)",
  "metaKeywords": ["array", "of", "relevant", "keywords", "for", "pakistan", "market"],
  "ogTitle": "OpenGraph title for social sharing (engaging, max 60 chars)",
  "ogDescription": "OpenGraph description (max 200 chars, highlight key benefits)",
  "twitterTitle": "Twitter card title (concise, max 55 chars)",
  "twitterDescription": "Twitter description (max 140 chars, call to action)",
  "seoTitle": "H1 title for product page (descriptive, keyword-rich)",
  "seoDescription": "Rich product description for the page (2-3 sentences)",
  "schemaDescription": "Schema.org description (factual, feature-focused)"
}

Focus on:
- Pakistan market (mention cities like Lahore, Karachi if relevant)
- Smart watch features (health tracking, GPS, battery life, water resistance)
- Trust signals (warranty, genuine products, free shipping)
- Call to action (buy now, shop online)

Return ONLY valid JSON, no markdown or explanation.`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1000,
    });

    const response = completion.choices[0]?.message?.content || "";
    
    // Parse JSON from response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        metaTitle: parsed.metaTitle || `${product.name} - Buy Online | SmartTime Pakistan`,
        metaDescription: parsed.metaDescription || `Shop ${product.name} at ₨${product.price}. Free shipping, 2-year warranty.`,
        metaKeywords: parsed.metaKeywords || ["smart watch", "buy online", "pakistan"],
        ogTitle: parsed.ogTitle || product.name,
        ogDescription: parsed.ogDescription || parsed.metaDescription,
        twitterTitle: parsed.twitterTitle || parsed.ogTitle || product.name,
        twitterDescription: parsed.twitterDescription || parsed.metaDescription,
        seoTitle: parsed.seoTitle || product.name,
        seoDescription: parsed.seoDescription || product.description || "",
        schemaDescription: parsed.schemaDescription || product.description || "",
      };
    }

    throw new Error("Could not parse SEO response");
  } catch (error) {
    console.error("Error generating SEO:", error);
    // Return fallback SEO data
    return {
      metaTitle: `${product.name} - Buy Online | SmartTime Pakistan`,
      metaDescription: `Shop ${product.name} at ₨${product.price.toLocaleString()}. Premium smart watch with ${product.specs?.battery_life || "long battery life"}. Free shipping, 2-year warranty. Order now!`,
      metaKeywords: [
        "smart watch",
        "buy smartwatch",
        product.brand?.toLowerCase() || "smarttime",
        product.category?.toLowerCase() || "fitness",
        "pakistan",
        "online shopping",
      ],
      ogTitle: `${product.name} | SmartTime`,
      ogDescription: `Premium ${product.category || "smart watch"} with advanced features. Shop now with free shipping!`,
      twitterTitle: product.name,
      twitterDescription: `Get ${product.name} at ₨${product.price.toLocaleString()}. Free shipping in Pakistan!`,
      seoTitle: product.name,
      seoDescription: product.description || `Premium ${product.category || "smart watch"} from ${product.brand || "SmartTime"}.`,
      schemaDescription: `${product.name} - ${product.description || "Premium smart watch with advanced health monitoring and connectivity features."}`,
    };
  }
}

export async function generateProductDescription(product: ProductInfo): Promise<string> {
  const specsText = product.specs
    ? Object.entries(product.specs)
        .filter(([, value]) => value !== null && value !== undefined)
        .map(([key, value]) => {
          const formattedKey = key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
          return `${formattedKey}: ${value}`;
        })
        .join("\n- ")
    : "";

  const prompt = `You are a professional copywriter for SmartTime, a premium smart watch store in Pakistan.

Write an engaging, SEO-optimized product description for:

Product: ${product.name}
Brand: ${product.brand || "SmartTime"}
Category: ${product.category || "Smart Watch"}
Price: ₨${product.price.toLocaleString()}
Specifications:
- ${specsText || "Premium smart watch features"}

Requirements:
1. Write 3-4 paragraphs (150-200 words total)
2. Highlight key features and benefits
3. Include emotional appeal (lifestyle, health, productivity)
4. Mention Pakistan market specifics (warranty, shipping)
5. Use power words and sensory language
6. Include a subtle call-to-action
7. Format with proper paragraphs

Focus on:
- Health & fitness tracking capabilities
- Battery life and durability
- Smart connectivity features
- Design and comfort
- Value proposition

Write the description directly, no markdown headers or formatting.`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.8,
      max_tokens: 500,
    });

    const description = completion.choices[0]?.message?.content || "";
    return description.trim();
  } catch (error) {
    console.error("Error generating description:", error);
    return `Introducing the ${product.name} - your ultimate companion for a smarter lifestyle.

This premium ${product.category || "smart watch"} from ${product.brand || "SmartTime"} combines cutting-edge technology with elegant design. Whether you're tracking your fitness goals, staying connected on the go, or simply expressing your style, this watch delivers exceptional performance.

${specsText ? `Key Features:\n- ${specsText}` : "Experience advanced health monitoring, seamless connectivity, and long-lasting battery life."}

Available exclusively at SmartTime Pakistan with free nationwide shipping and a comprehensive 2-year warranty. Elevate your wrist game today!`;
  }
}

export async function generateCategorySEO(categoryName: string, productCount: number): Promise<SEOData> {
  const prompt = `Generate SEO content for a smart watch category page:

Category: ${categoryName} Smart Watches
Product Count: ${productCount}+ watches
Store: SmartTime Pakistan

Generate JSON with: metaTitle, metaDescription, metaKeywords, ogTitle, ogDescription, twitterTitle, twitterDescription, seoTitle, seoDescription, schemaDescription

Focus on Pakistan market, smart watch benefits, and shopping incentives.
Return ONLY valid JSON.`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 800,
    });

    const response = completion.choices[0]?.message?.content || "";
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed as SEOData;
    }

    throw new Error("Could not parse category SEO");
  } catch (error) {
    console.error("Error generating category SEO:", error);
    return {
      metaTitle: `${categoryName} Smart Watches - Shop Online | SmartTime Pakistan`,
      metaDescription: `Explore ${productCount}+ ${categoryName} smart watches. Premium quality, free shipping, 2-year warranty. Shop now at SmartTime Pakistan!`,
      metaKeywords: [categoryName.toLowerCase(), "smart watch", "pakistan", "buy online", "free shipping"],
      ogTitle: `${categoryName} Smart Watches Collection`,
      ogDescription: `Discover premium ${categoryName} smart watches at SmartTime Pakistan`,
      twitterTitle: `${categoryName} Watches | SmartTime`,
      twitterDescription: `Shop ${categoryName} smart watches with free shipping in Pakistan`,
      seoTitle: `${categoryName} Smart Watches`,
      seoDescription: `Browse our collection of premium ${categoryName} smart watches`,
      schemaDescription: `${categoryName} smart watch collection at SmartTime Pakistan`,
    };
  }
}
