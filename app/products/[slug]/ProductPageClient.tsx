"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Share2, ChevronRight, Minus, Plus, Check, Truck, Shield, Clock, Star, Battery, Bluetooth, Activity, Watch, Droplets } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { toast } from "sonner";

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
}

export default function ProductPageClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "Black");
  const [quantity, setQuantity] = useState(1);

  const images = product.images?.length > 0 ? product.images : [product.image];
  const discountedPrice = product.discount > 0 ? product.price - product.discount : product.price;
  const discountPercentage = product.discount > 0 ? Math.round((product.discount / product.price) * 100) : 0;

  const handleAddToCart = () => {
    if (!product.in_stock || product.stock <= 0) {
      toast.error("This product is out of stock");
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      price: discountedPrice,
      image: product.image,
      quantity,
    });
    toast.success(`${product.name} added to cart!`);
  };

  const specs = product.specs || {};

  return (
    <main className="min-h-screen pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-[#718096] mb-8"
        >
          <Link href="/" className="hover:text-[#d69e2e] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/collection" className="hover:text-[#d69e2e] transition-colors">
            Smart Watches
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link
            href={`/collection?category=${product.category}`}
            className="hover:text-[#d69e2e] transition-colors capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#d69e2e]">{product.name}</span>
        </motion.nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl bg-[#1a1a24] overflow-hidden border border-[#2d3748]">
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 z-10 badge-sale">
                  -{discountPercentage}% OFF
                </span>
              )}
              <Image
                src={images[selectedImage] || product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Thumbnail Gallery */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      selectedImage === index
                        ? "border-[#d69e2e]"
                        : "border-[#2d3748] hover:border-[#4a5568]"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Brand & Category */}
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#d69e2e]/20 text-[#d69e2e] text-sm font-medium">
                {product.brand}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#1a365d]/50 text-[#4299e1] text-sm capitalize">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-white font-serif">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < 4 ? "fill-[#d69e2e] text-[#d69e2e]" : "text-[#2d3748]"}`}
                  />
                ))}
              </div>
              <span className="text-[#a0aec0]">4.5 (24 reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-white">
                ₨{discountedPrice.toLocaleString()}
              </span>
              {product.discount > 0 && (
                <>
                  <span className="text-xl text-[#718096] line-through">
                    ₨{product.price.toLocaleString()}
                  </span>
                  <span className="px-2 py-1 bg-[#48bb78]/20 text-[#48bb78] text-sm rounded-lg">
                    Save ₨{product.discount.toLocaleString()}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-[#a0aec0] leading-relaxed">
              {product.description || `Premium ${product.category} smart watch from ${product.brand} with advanced health monitoring and connectivity features.`}
            </p>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {specs.battery_life && (
                <div className="p-4 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-center">
                  <Battery className="w-6 h-6 text-[#48bb78] mx-auto mb-2" />
                  <p className="text-xs text-[#718096]">Battery</p>
                  <p className="text-sm font-semibold text-white">{specs.battery_life as string}</p>
                </div>
              )}
              {specs.water_resistance && (
                <div className="p-4 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-center">
                  <Droplets className="w-6 h-6 text-[#4299e1] mx-auto mb-2" />
                  <p className="text-xs text-[#718096]">Water Proof</p>
                  <p className="text-sm font-semibold text-white">{specs.water_resistance as string}</p>
                </div>
              )}
              {specs.display_type && (
                <div className="p-4 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-center">
                  <Watch className="w-6 h-6 text-[#d69e2e] mx-auto mb-2" />
                  <p className="text-xs text-[#718096]">Display</p>
                  <p className="text-sm font-semibold text-white">{specs.display_type as string}</p>
                </div>
              )}
              {specs.bluetooth && (
                <div className="p-4 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-center">
                  <Bluetooth className="w-6 h-6 text-[#667eea] mx-auto mb-2" />
                  <p className="text-xs text-[#718096]">Bluetooth</p>
                  <p className="text-sm font-semibold text-white">{specs.bluetooth as string}</p>
                </div>
              )}
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-sm font-medium text-[#a0aec0] mb-3">
                  Color: <span className="text-white">{selectedColor}</span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-xl border transition-all ${
                        selectedColor === color
                          ? "border-[#d69e2e] bg-[#d69e2e]/10 text-[#d69e2e]"
                          : "border-[#2d3748] text-[#a0aec0] hover:border-[#4a5568]"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="text-sm font-medium text-[#a0aec0] mb-3">Quantity</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-xl border border-[#2d3748] overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-[#a0aec0] hover:bg-[#2d3748] transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-14 text-center text-white font-semibold">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                    className="p-3 text-[#a0aec0] hover:bg-[#2d3748] transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-sm text-[#718096]">
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.in_stock || product.stock <= 0}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#d69e2e]/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                {product.in_stock && product.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
              <button className="p-4 rounded-xl border border-[#2d3748] text-[#a0aec0] hover:text-[#f56565] hover:border-[#f56565] transition-all">
                <Heart className="w-6 h-6" />
              </button>
              <button className="p-4 rounded-xl border border-[#2d3748] text-[#a0aec0] hover:text-[#d69e2e] hover:border-[#d69e2e] transition-all">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2d3748]">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-[#48bb78]" />
                <div>
                  <p className="text-sm font-medium text-white">Free Delivery</p>
                  <p className="text-xs text-[#718096]">Nationwide</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#4299e1]" />
                <div>
                  <p className="text-sm font-medium text-white">{(specs.warranty as string) || "1 Year"} Warranty</p>
                  <p className="text-xs text-[#718096]">Full coverage</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-[#d69e2e]" />
                <div>
                  <p className="text-sm font-medium text-white">COD Available</p>
                  <p className="text-xs text-[#718096]">Pay on delivery</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Specifications Table */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-white mb-8 font-serif">Technical Specifications</h2>
          <div className="rounded-2xl bg-[#1a1a24] border border-[#2d3748] overflow-hidden">
            <table className="w-full">
              <tbody>
                {Object.entries(specs).map(([key, value], index) => {
                  if (value === null || value === undefined) return null;
                  const formattedKey = key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
                  const displayValue = typeof value === "boolean" ? (value ? "Yes" : "No") : String(value);
                  
                  return (
                    <tr
                      key={key}
                      className={index % 2 === 0 ? "bg-[#12121a]" : ""}
                    >
                      <td className="px-6 py-4 text-[#718096] font-medium w-1/3">
                        {formattedKey}
                      </td>
                      <td className="px-6 py-4 text-white">{displayValue}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Features */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-white mb-8 font-serif">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.heart_rate && (
              <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                <Activity className="w-10 h-10 text-[#f56565] mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Heart Rate Monitor</h3>
                <p className="text-[#a0aec0]">24/7 continuous heart rate tracking with alerts for abnormal readings</p>
              </div>
            )}
            {specs.spo2 && (
              <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                <Activity className="w-10 h-10 text-[#4299e1] mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Blood Oxygen (SpO2)</h3>
                <p className="text-[#a0aec0]">Monitor your blood oxygen saturation levels anytime</p>
              </div>
            )}
            {specs.sleep_tracking && (
              <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                <Clock className="w-10 h-10 text-[#667eea] mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Sleep Tracking</h3>
                <p className="text-[#a0aec0]">Comprehensive sleep analysis with stages and quality score</p>
              </div>
            )}
            {specs.gps && (
              <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                <Watch className="w-10 h-10 text-[#48bb78] mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Built-in GPS</h3>
                <p className="text-[#a0aec0]">Track your outdoor activities without your phone</p>
              </div>
            )}
            {specs.nfc_payment && (
              <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                <Shield className="w-10 h-10 text-[#d69e2e] mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">NFC Payments</h3>
                <p className="text-[#a0aec0]">Make secure contactless payments from your wrist</p>
              </div>
            )}
            {specs.water_resistance && (
              <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                <Droplets className="w-10 h-10 text-[#4299e1] mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Water Resistant</h3>
                <p className="text-[#a0aec0]">{specs.water_resistance as string} rating - perfect for swimming and water activities</p>
              </div>
            )}
          </div>
        </motion.section>
      </div>
    </main>
  );
}
