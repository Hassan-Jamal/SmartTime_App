"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, Sparkles, Loader2, Watch, Plus, X } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { createProduct } from "@/lib/api-client";

const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().optional(),
  price: z.number().min(1, "Price must be greater than 0"),
  discount: z.number().min(0).default(0),
  stock: z.number().min(0).default(0),
  brand: z.string().default("SmartTime"),
  category: z.string().default("fitness"),
  image: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  colors: z.array(z.string()).default(["Black"]),
  specs: z.object({
    display_size: z.string().optional(),
    display_type: z.string().optional(),
    resolution: z.string().optional(),
    battery_life: z.string().optional(),
    water_resistance: z.string().optional(),
    gps: z.boolean().optional(),
    heart_rate: z.boolean().optional(),
    spo2: z.boolean().optional(),
    sleep_tracking: z.boolean().optional(),
    nfc_payment: z.boolean().optional(),
    bluetooth: z.string().optional(),
    strap_material: z.string().optional(),
    case_material: z.string().optional(),
    warranty: z.string().optional(),
  }).optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function AddProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingSEO, setIsGeneratingSEO] = useState(false);
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [newColor, setNewColor] = useState("");
  const [seoData, setSeoData] = useState<{
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string[];
    ogTitle?: string;
    ogDescription?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      brand: "SmartTime",
      category: "fitness",
      stock: 0,
      discount: 0,
      colors: ["Black"],
      specs: {
        gps: false,
        heart_rate: true,
        spo2: false,
        sleep_tracking: true,
        nfc_payment: false,
      },
    },
  });

  const watchedColors = watch("colors") || [];
  const watchedName = watch("name");
  const watchedDescription = watch("description");
  const watchedPrice = watch("price");
  const watchedBrand = watch("brand");
  const watchedCategory = watch("category");
  const watchedSpecs = watch("specs");

  const categories = [
    { id: "fitness", name: "Fitness" },
    { id: "luxury", name: "Luxury" },
    { id: "sports", name: "Sports" },
    { id: "classic", name: "Classic" },
    { id: "kids", name: "Kids" },
  ];

  const generateSlug = () => {
    const name = watchedName;
    if (name) {
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setValue("slug", slug);
    }
  };

  const addColor = () => {
    if (newColor.trim() && !watchedColors.includes(newColor.trim())) {
      setValue("colors", [...watchedColors, newColor.trim()]);
      setNewColor("");
    }
  };

  const removeColor = (color: string) => {
    setValue("colors", watchedColors.filter((c) => c !== color));
  };

  const generateSEO = async () => {
    if (!watchedName || !watchedPrice) {
      toast.error("Please fill in product name and price first");
      return;
    }

    setIsGeneratingSEO(true);
    try {
      const response = await fetch("/api/ai/generate-seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: watchedName,
          description: watchedDescription,
          price: watchedPrice,
          brand: watchedBrand,
          category: watchedCategory,
          specs: watchedSpecs,
        }),
      });

      if (!response.ok) throw new Error("Failed to generate SEO");

      const data = await response.json();
      setSeoData(data);
      toast.success("SEO content generated!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate SEO content");
    } finally {
      setIsGeneratingSEO(false);
    }
  };

  const generateDescription = async () => {
    if (!watchedName) {
      toast.error("Please fill in product name first");
      return;
    }

    setIsGeneratingDesc(true);
    try {
      const response = await fetch("/api/ai/generate-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: watchedName,
          price: watchedPrice,
          brand: watchedBrand,
          category: watchedCategory,
          specs: watchedSpecs,
        }),
      });

      if (!response.ok) throw new Error("Failed to generate description");

      const data = await response.json();
      setValue("description", data.description);
      toast.success("Description generated!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate description");
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    try {
      const productData = {
        ...data,
        in_stock: data.stock > 0,
        images: data.image ? [data.image] : [],
        meta_title: seoData?.metaTitle,
        meta_description: seoData?.metaDescription,
        meta_keywords: seoData?.metaKeywords,
        og_title: seoData?.ogTitle,
        og_description: seoData?.ogDescription,
      };

      await createProduct(productData);
      toast.success("Product created successfully!");
      router.push("/admin");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-8 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
      {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
        <Link
          href="/admin"
            className="inline-flex items-center gap-2 text-[#a0aec0] hover:text-[#d69e2e] transition-colors mb-4"
        >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
        </Link>
          <h1 className="text-3xl font-bold text-white font-serif">Add New Smart Watch</h1>
          <p className="text-[#a0aec0] mt-2">Fill in the details to add a new product</p>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Watch className="w-5 h-5 text-[#d69e2e]" />
              Basic Information
            </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                Product Name *
              </label>
              <input
                  type="text"
                {...register("name")}
                  onBlur={generateSlug}
                  placeholder="e.g., SmartTime Pro Ultra"
                  className="input-field"
              />
              {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Slug *
              </label>
              <input
                  type="text"
                  {...register("slug")}
                  placeholder="smarttime-pro-ultra"
                  className="input-field"
                />
                {errors.slug && (
                  <p className="text-red-400 text-sm mt-1">{errors.slug.message}</p>
                )}
          </div>

            <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Brand
              </label>
                <input
                  type="text"
                  {...register("brand")}
                  placeholder="SmartTime"
                  className="input-field"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Category
              </label>
                <select {...register("category")} className="input-field">
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
              </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Image URL
              </label>
              <input
                  type="url"
                  {...register("image")}
                  placeholder="https://example.com/image.jpg"
                  className="input-field"
                />
          </div>

          <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Price (₨) *
              </label>
                <input
                  type="number"
                  {...register("price", { valueAsNumber: true })}
                  placeholder="29999"
                  className="input-field"
                />
                {errors.price && (
                  <p className="text-red-400 text-sm mt-1">{errors.price.message}</p>
            )}
          </div>

          <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Discount (₨)
            </label>
            <input
                  type="number"
                  {...register("discount", { valueAsNumber: true })}
                  placeholder="5000"
                  className="input-field"
                />
          </div>

          <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Stock
                </label>
              <input
                  type="number"
                  {...register("stock", { valueAsNumber: true })}
                  placeholder="100"
                  className="input-field"
                />
          </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Colors
            </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {watchedColors.map((color) => (
                    <span
                      key={color}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#d69e2e]/20 text-[#d69e2e] text-sm"
                    >
                      {color}
                      <button
                        type="button"
                        onClick={() => removeColor(color)}
                        className="hover:text-red-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newColor}
                    onChange={(e) => setNewColor(e.target.value)}
                    placeholder="Add color..."
                    className="input-field flex-1"
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addColor())}
                  />
                  <button
                    type="button"
                    onClick={addColor}
                    className="px-4 py-2 rounded-xl bg-[#d69e2e]/20 text-[#d69e2e] hover:bg-[#d69e2e]/30 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
          </div>

              <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-[#a0aec0]">
                    Description
            </label>
                  <button
                    type="button"
                    onClick={generateDescription}
                    disabled={isGeneratingDesc}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a365d]/50 text-[#4299e1] hover:bg-[#1a365d] transition-colors text-sm"
                  >
                    {isGeneratingDesc ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    Generate with AI
                  </button>
                </div>
                <textarea
                  {...register("description")}
                  rows={5}
                  placeholder="Product description..."
                  className="input-field resize-none"
                />
              </div>
            </div>
          </motion.div>

          {/* Specifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]"
          >
            <h2 className="text-xl font-bold text-white mb-6">Technical Specifications</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Display Size
                </label>
                <input
                  type="text"
                  {...register("specs.display_size")}
                  placeholder="1.9 inch"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Display Type
                </label>
                <input
                  type="text"
                  {...register("specs.display_type")}
                  placeholder="AMOLED"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Resolution
                </label>
                <input
                  type="text"
                  {...register("specs.resolution")}
                  placeholder="454x454"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Battery Life
                </label>
                <input
                  type="text"
                  {...register("specs.battery_life")}
                  placeholder="7 days"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Water Resistance
                </label>
                <input
                  type="text"
                  {...register("specs.water_resistance")}
                  placeholder="5ATM"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Bluetooth
                </label>
                <input
                  type="text"
                  {...register("specs.bluetooth")}
                  placeholder="5.2"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Strap Material
                </label>
                <input
                  type="text"
                  {...register("specs.strap_material")}
                  placeholder="Silicone"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Case Material
                </label>
                <input
                  type="text"
                  {...register("specs.case_material")}
                  placeholder="Aluminum"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                  Warranty
                </label>
                <input
                  type="text"
                  {...register("specs.warranty")}
                  placeholder="2 years"
                  className="input-field"
                />
              </div>
            </div>

            {/* Feature Toggles */}
            <div className="mt-6 pt-6 border-t border-[#2d3748]">
              <h3 className="text-lg font-semibold text-white mb-4">Features</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { key: "gps", label: "GPS" },
                  { key: "heart_rate", label: "Heart Rate" },
                  { key: "spo2", label: "SpO2" },
                  { key: "sleep_tracking", label: "Sleep Tracking" },
                  { key: "nfc_payment", label: "NFC Payment" },
                ].map((feature) => (
                  <label
                    key={feature.key}
                    className="flex items-center gap-2 p-3 rounded-xl bg-[#12121a] border border-[#2d3748] cursor-pointer hover:border-[#d69e2e]/50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      {...register(`specs.${feature.key}` as const)}
                      className="w-4 h-4 rounded border-[#2d3748] bg-[#1a1a24] text-[#d69e2e] focus:ring-[#d69e2e] focus:ring-offset-0"
                    />
                    <span className="text-sm text-[#a0aec0]">{feature.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>

          {/* SEO Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">SEO & Meta Tags</h2>
              <button
                type="button"
                onClick={generateSEO}
                disabled={isGeneratingSEO}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#d69e2e]/30 transition-all duration-200"
              >
                {isGeneratingSEO ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Sparkles className="w-5 h-5" />
                )}
                Generate SEO with AI
              </button>
            </div>

            {seoData && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                    Meta Title
                  </label>
                  <div className="p-3 rounded-xl bg-[#12121a] border border-[#2d3748] text-white">
                    {seoData.metaTitle}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                    Meta Description
                  </label>
                  <div className="p-3 rounded-xl bg-[#12121a] border border-[#2d3748] text-white">
                    {seoData.metaDescription}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                    Keywords
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {seoData.metaKeywords?.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-3 py-1 rounded-full bg-[#1a365d]/50 text-[#4299e1] text-sm"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                      OG Title
                    </label>
                    <div className="p-3 rounded-xl bg-[#12121a] border border-[#2d3748] text-white text-sm">
                      {seoData.ogTitle}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                      OG Description
                    </label>
                    <div className="p-3 rounded-xl bg-[#12121a] border border-[#2d3748] text-white text-sm">
                      {seoData.ogDescription}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!seoData && (
              <p className="text-[#718096] text-center py-8">
                Click &quot;Generate SEO with AI&quot; to create optimized meta tags
              </p>
            )}
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-end gap-4"
          >
            <Link
              href="/admin"
              className="px-6 py-3 rounded-xl border-2 border-[#2d3748] text-[#a0aec0] font-semibold hover:border-[#d69e2e] hover:text-[#d69e2e] transition-all duration-200"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#d69e2e]/30 transition-all duration-200 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  Create Product
                </>
              )}
            </button>
          </motion.div>
        </form>
    </div>
    </main>
  );
}
