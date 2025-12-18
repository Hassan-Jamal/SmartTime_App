"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Eye, Star, Battery, Bluetooth, Activity } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  discount?: number;
  stock?: number;
  brand?: string;
  slug?: string;
  specs?: {
    battery_life?: string;
    water_resistance?: string;
    display_type?: string;
    heart_rate?: boolean;
    gps?: boolean;
    [key: string]: unknown;
  };
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  discount = 0,
  stock = 0,
  brand = "SmartTime",
  slug,
  specs,
}: ProductCardProps) {
  const { addItem } = useCart();
  
  const discountedPrice = discount > 0 ? price - discount : price;
  const discountPercentage = discount > 0 ? Math.round((discount / price) * 100) : 0;
  const isOutOfStock = stock <= 0;
  
  const productSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isOutOfStock) {
      toast.error("This product is out of stock");
      return;
    }

    addItem({
      id,
      name,
      price: discountedPrice,
      image,
      quantity: 1,
    });
    toast.success(`${name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <Link href={`/products/${productSlug}`}>
        <div className="product-card">
          {/* Image Container */}
          <div className="relative aspect-square bg-gradient-to-br from-[#1a1a24] to-[#12121a] overflow-hidden">
            {/* Badges */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
              {discount > 0 && (
                <span className="badge-sale">
                  -{discountPercentage}%
                </span>
              )}
              {category && (
                <span className="px-3 py-1 bg-[#1a365d]/80 backdrop-blur-sm text-[#4299e1] text-xs font-medium rounded-full capitalize">
                  {category}
                </span>
              )}
            </div>

            {/* Stock Status */}
            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
                <span className="px-4 py-2 bg-red-500/90 text-white text-sm font-medium rounded-full">
                  Out of Stock
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
              <button className="w-10 h-10 rounded-full bg-[#0a0a0f]/80 backdrop-blur-sm border border-[#2d3748] flex items-center justify-center text-[#a0aec0] hover:text-[#f56565] hover:border-[#f56565] transition-all duration-200">
                <Heart className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#0a0a0f]/80 backdrop-blur-sm border border-[#2d3748] flex items-center justify-center text-[#a0aec0] hover:text-[#d69e2e] hover:border-[#d69e2e] transition-all duration-200">
                <Eye className="w-5 h-5" />
              </button>
            </div>

            {/* Product Image */}
            <div className="relative w-full h-full transform group-hover:scale-110 transition-transform duration-700">
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>

            {/* Quick Specs Overlay */}
            {specs && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0a0f] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex items-center justify-center gap-4 text-xs text-[#a0aec0]">
                  {specs.battery_life && (
                    <div className="flex items-center gap-1">
                      <Battery className="w-4 h-4 text-[#48bb78]" />
                      <span>{specs.battery_life}</span>
                    </div>
                  )}
                  {specs.water_resistance && (
                    <div className="flex items-center gap-1">
                      <span className="text-[#4299e1]">💧</span>
                      <span>{specs.water_resistance}</span>
                    </div>
                  )}
                  {specs.heart_rate && (
                    <div className="flex items-center gap-1">
                      <Activity className="w-4 h-4 text-[#f56565]" />
                      <span>HR</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Brand */}
            <p className="text-xs text-[#d69e2e] font-medium uppercase tracking-wider mb-1">
              {brand}
            </p>

            {/* Name */}
            <h3 className="font-semibold text-white text-lg mb-2 line-clamp-1 group-hover:text-[#d69e2e] transition-colors duration-200">
              {name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < 4 ? "fill-[#d69e2e] text-[#d69e2e]" : "text-[#2d3748]"}`}
                />
              ))}
              <span className="text-xs text-[#718096] ml-1">(4.0)</span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-white">
                  ₨{discountedPrice.toLocaleString()}
                </span>
                {discount > 0 && (
                  <span className="text-sm text-[#718096] line-through">
                    ₨{price.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                isOutOfStock
                  ? "bg-[#2d3748] text-[#718096] cursor-not-allowed"
                  : "bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] hover:shadow-lg hover:shadow-[#d69e2e]/30"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{isOutOfStock ? "Out of Stock" : "Add to Cart"}</span>
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
