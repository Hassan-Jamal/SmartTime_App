"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, Search, ChevronDown, Watch, Activity, Award, Shield, Sparkles } from "lucide-react";
import ProductCard from "@/components/product-card";
import { getProducts } from "@/lib/api-client";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  discount: number;
  image: string;
  category: string;
  brand: string;
  stock: number;
  specs?: Record<string, unknown>;
}

function CollectionContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "All Watches", icon: Watch },
    { id: "fitness", name: "Fitness", icon: Activity },
    { id: "luxury", name: "Luxury", icon: Award },
    { id: "sports", name: "Sports", icon: Shield },
    { id: "classic", name: "Classic", icon: Sparkles },
    { id: "kids", name: "Kids", icon: Watch },
  ];

  const brands = ["all", "SmartTime", "Apple", "Samsung", "Garmin", "Fitbit", "Huawei"];

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand !== "all") {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // Price filter
    result = result.filter((p) => {
      const finalPrice = p.discount ? p.price - p.discount : p.price;
      return finalPrice >= priceRange[0] && finalPrice <= priceRange[1];
    });

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => (a.price - (a.discount || 0)) - (b.price - (b.discount || 0)));
        break;
      case "price-high":
        result.sort((a, b) => (b.price - (b.discount || 0)) - (a.price - (a.discount || 0)));
        break;
      case "newest":
        result.reverse();
        break;
      case "discount":
        result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, selectedBrand, priceRange, sortBy, searchQuery]);

  // Update category from URL params
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  return (
    <main className="min-h-screen pt-8">
      {/* Header */}
      <section className="py-12 bg-[#12121a]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-serif mb-4">
              Smart Watch Collection
            </h1>
            <p className="text-[#a0aec0] text-lg max-w-2xl mx-auto">
              Discover our curated selection of premium smart watches for every lifestyle
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="py-8 border-b border-[#2d3748]">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? "bg-[#d69e2e] text-[#0a0a0f]"
                    : "bg-[#1a1a24] text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 border border-[#2d3748]"
                }`}
              >
                <cat.icon className="w-5 h-5" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="sticky top-28 space-y-6">
                {/* Search */}
                <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                  <h3 className="text-white font-semibold mb-4">Search</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
                    <input
                      type="text"
                      placeholder="Search watches..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#12121a] border border-[#2d3748] text-white placeholder-[#718096] focus:outline-none focus:border-[#d69e2e] transition-colors"
                    />
                  </div>
                </div>

                {/* Brand Filter */}
                <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                  <h3 className="text-white font-semibold mb-4">Brand</h3>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 capitalize ${
                          selectedBrand === brand
                            ? "bg-[#d69e2e]/20 text-[#d69e2e]"
                            : "text-[#a0aec0] hover:bg-[#2d3748]"
                        }`}
                      >
                        {brand === "all" ? "All Brands" : brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="p-6 rounded-2xl bg-[#1a1a24] border border-[#2d3748]">
                  <h3 className="text-white font-semibold mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-full px-3 py-2 rounded-lg bg-[#12121a] border border-[#2d3748] text-white text-sm focus:outline-none focus:border-[#d69e2e]"
                        placeholder="Min"
                      />
                      <span className="text-[#718096]">-</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full px-3 py-2 rounded-lg bg-[#12121a] border border-[#2d3748] text-white text-sm focus:outline-none focus:border-[#d69e2e]"
                        placeholder="Max"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: "Under ₨10K", range: [0, 10000] },
                        { label: "₨10K-₨25K", range: [10000, 25000] },
                        { label: "₨25K-₨50K", range: [25000, 50000] },
                        { label: "Over ₨50K", range: [50000, 100000] },
                      ].map((option) => (
                        <button
                          key={option.label}
                          onClick={() => setPriceRange(option.range as [number, number])}
                          className="px-3 py-2 text-xs rounded-lg bg-[#12121a] text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Reset Filters */}
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedBrand("all");
                    setPriceRange([0, 100000]);
                    setSearchQuery("");
                  }}
                  className="w-full py-3 rounded-xl border-2 border-[#d69e2e] text-[#d69e2e] font-semibold hover:bg-[#d69e2e] hover:text-[#0a0a0f] transition-all duration-200"
                >
                  Reset Filters
                </button>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <p className="text-[#a0aec0]">
                  Showing <span className="text-white font-semibold">{filteredProducts.length}</span> watches
                </p>

                <div className="flex items-center gap-4">
                  {/* Mobile Filter Toggle */}
                  <button
                    onClick={() => setShowFilters(true)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-[#a0aec0]"
                  >
                    <SlidersHorizontal className="w-5 h-5" />
                    Filters
                  </button>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none px-4 py-2 pr-10 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-white focus:outline-none focus:border-[#d69e2e] cursor-pointer"
                    >
                      <option value="featured">Featured</option>
                      <option value="newest">Newest</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="discount">Biggest Discount</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096] pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Products */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="aspect-[3/4] rounded-2xl skeleton" />
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                  <Watch className="w-16 h-16 text-[#2d3748] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">No watches found</h3>
                  <p className="text-[#718096]">Try adjusting your filters or search query</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      name={product.name}
                      price={product.price}
                      image={product.image || "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800"}
                      category={product.category}
                      discount={product.discount}
                      stock={product.stock}
                      brand={product.brand}
                      slug={product.slug}
                      specs={product.specs}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            className="absolute left-0 top-0 h-full w-80 bg-[#12121a] border-r border-[#2d3748] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Filters</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 rounded-full hover:bg-[#2d3748] text-[#a0aec0]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Search</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
                  <input
                    type="text"
                    placeholder="Search watches..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-white placeholder-[#718096] focus:outline-none focus:border-[#d69e2e]"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                        selectedCategory === cat.id
                          ? "bg-[#d69e2e]/20 text-[#d69e2e]"
                          : "text-[#a0aec0] hover:bg-[#2d3748]"
                      }`}
                    >
                      <cat.icon className="w-5 h-5" />
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Brand</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all capitalize ${
                        selectedBrand === brand
                          ? "bg-[#d69e2e]/20 text-[#d69e2e]"
                          : "text-[#a0aec0] hover:bg-[#2d3748]"
                      }`}
                    >
                      {brand === "all" ? "All Brands" : brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <button
                onClick={() => setShowFilters(false)}
                className="w-full py-3 rounded-xl bg-[#d69e2e] text-[#0a0a0f] font-semibold"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
}

export default function CollectionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-4 border-[#d69e2e] border-t-transparent animate-spin" />
      </div>
    }>
      <CollectionContent />
    </Suspense>
  );
}
