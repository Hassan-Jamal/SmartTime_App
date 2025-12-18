"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Watch, Heart, Activity, Battery, Bluetooth, Shield, Truck, Award, Star, ChevronRight, Zap, Sparkles, Play, Mail, Check, Phone, MapPin } from "lucide-react";
import ProductCard from "@/components/product-card";
import Header from "@/components/header";
import Footer from "@/components/footer";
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

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data.slice(0, 8));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const categories = [
    { name: "Fitness", slug: "fitness", icon: Activity, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400", count: "20+ Watches" },
    { name: "Luxury", slug: "luxury", icon: Award, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400", count: "15+ Watches" },
    { name: "Sports", slug: "sports", icon: Shield, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400", count: "25+ Watches" },
    { name: "Classic", slug: "classic", icon: Watch, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", count: "18+ Watches" },
  ];

  const features = [
    { icon: Activity, title: "Health Monitoring", desc: "Track heart rate, SpO2, sleep, and stress levels 24/7" },
    { icon: Battery, title: "Long Battery Life", desc: "Up to 21 days of battery on a single charge" },
    { icon: Bluetooth, title: "Smart Connectivity", desc: "Seamless sync with iOS and Android devices" },
    { icon: Shield, title: "Water Resistant", desc: "Built to withstand water up to 50 meters" },
  ];

  const testimonials = [
    { name: "Ali Hassan", role: "Fitness Enthusiast", text: "The FitTrack Active has transformed my workout routine. The heart rate monitoring is incredibly accurate!", rating: 5, image: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Sara Khan", role: "Business Professional", text: "SmartTime Pro Ultra is the perfect blend of elegance and technology. Love the NFC payment feature!", rating: 5, image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Ahmed Malik", role: "Adventure Seeker", text: "SportX Rugged survived everything I threw at it - hiking, swimming, you name it. Truly durable!", rating: 5, image: "https://randomuser.me/api/portraits/men/67.jpg" },
  ];

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const brands = [
    { name: "Apple", logo: "🍎" },
    { name: "Samsung", logo: "📱" },
    { name: "Garmin", logo: "🏃" },
    { name: "Fitbit", logo: "💪" },
    { name: "Huawei", logo: "🌐" },
    { name: "Xiaomi", logo: "⚡" },
  ];

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/95 to-transparent z-10" />
          <Image
            src="https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=1920"
            alt="Smart Watch Hero"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-[20%] w-32 h-32 bg-gradient-to-br from-[#d69e2e]/20 to-transparent rounded-full blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 right-[30%] w-48 h-48 bg-gradient-to-br from-[#1a365d]/30 to-transparent rounded-full blur-3xl"
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d69e2e]/10 border border-[#d69e2e]/30 text-[#d69e2e] text-sm font-medium mb-6">
                <Watch className="w-4 h-4" />
                New Collection 2024
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 font-serif"
            >
              Smart Watches for the{" "}
              <span className="bg-gradient-to-r from-[#d69e2e] to-[#ecc94b] bg-clip-text text-transparent">
                Modern Life
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-[#a0aec0] mb-8 leading-relaxed"
            >
              Discover premium smart watches that blend cutting-edge technology with timeless elegance. Track your health, stay connected, and express your style.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/collection"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] font-semibold hover:shadow-xl hover:shadow-[#d69e2e]/30 transition-all duration-300"
              >
                Explore Collection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/collection?category=luxury"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-[#d69e2e] text-[#d69e2e] font-semibold hover:bg-[#d69e2e] hover:text-[#0a0a0f] transition-all duration-300"
              >
                Luxury Series
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-12 mt-12 pt-12 border-t border-[#2d3748]"
            >
              <div>
                <p className="text-3xl font-bold text-white">50+</p>
                <p className="text-[#718096]">Watch Models</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">10K+</p>
                <p className="text-[#718096]">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">2 Years</p>
                <p className="text-[#718096]">Warranty</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-[#12121a]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Find the perfect smart watch for your lifestyle</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/collection?category=${category.slug}`}>
                  <div className="group relative h-80 rounded-2xl overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent" />
                    <div className="absolute inset-0 p-6 flex flex-col justify-end">
                      <div className="w-12 h-12 rounded-full bg-[#d69e2e]/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-[#d69e2e] transition-all duration-300">
                        <category.icon className="w-6 h-6 text-[#d69e2e] group-hover:text-[#0a0a0f]" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                      <p className="text-[#a0aec0]">{category.count}</p>
                      <div className="mt-4 flex items-center gap-2 text-[#d69e2e] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <span>Explore</span>
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Featured Smart Watches</h2>
            <p className="section-subtitle">Handpicked selection of our best-selling smart watches</p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl skeleton" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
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
                  specs={product.specs as Record<string, unknown> | undefined}
                />
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/collection"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-[#d69e2e] text-[#d69e2e] font-semibold hover:bg-[#d69e2e] hover:text-[#0a0a0f] transition-all duration-300"
            >
              View All Watches
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#12121a]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Why Choose SmartTime</h2>
            <p className="section-subtitle">Premium features that set our smart watches apart</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-[#1a1a24] border border-[#2d3748] hover:border-[#d69e2e]/50 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-full bg-[#d69e2e]/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#d69e2e]/20 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-[#d69e2e]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-[#a0aec0]">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d] to-[#0a0a0f]" />
            <div className="relative grid lg:grid-cols-2 gap-12 p-12 lg:p-20">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d69e2e]/20 text-[#d69e2e] text-sm font-medium mb-6">
                  Limited Time Offer
                </span>
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-serif">
                  Save Up to <span className="text-[#d69e2e]">30%</span> on Selected Smart Watches
                </h2>
                <p className="text-[#a0aec0] text-lg mb-8 leading-relaxed">
                  Get exclusive discounts on our premium collection. Limited stock available. Don&apos;t miss this opportunity!
                </p>
                <Link
                  href="/collection?sale=true"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] font-semibold hover:shadow-xl hover:shadow-[#d69e2e]/30 transition-all duration-300"
                >
                  Shop Sale
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="relative h-64 lg:h-auto">
                <Image
                  src="https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600"
                  alt="Sale Banner"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#12121a]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Join thousands of satisfied smart watch owners</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-[#1a1a24] border border-[#2d3748]"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#d69e2e] text-[#d69e2e]" />
                  ))}
                </div>
                <p className="text-[#a0aec0] mb-6 leading-relaxed">&quot;{testimonial.text}&quot;</p>
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-[#718096]">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 border-t border-[#2d3748]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Truck, label: "Free Shipping", sublabel: "Orders over ₨10,000" },
              { icon: Shield, label: "2 Year Warranty", sublabel: "Full coverage" },
              { icon: Award, label: "Original Products", sublabel: "100% authentic" },
              { icon: Heart, label: "24/7 Support", sublabel: "Always here to help" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#d69e2e]/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-[#d69e2e]" />
                </div>
                <p className="font-semibold text-white">{item.label}</p>
                <p className="text-sm text-[#718096]">{item.sublabel}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-[#12121a]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-[#718096] text-sm uppercase tracking-wider">Trusted by Major Brands</p>
          </motion.div>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-2 text-[#4a5568] hover:text-[#d69e2e] transition-colors cursor-pointer"
              >
                <span className="text-3xl">{brand.logo}</span>
                <span className="text-xl font-semibold">{brand.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#d69e2e] via-[#b7791f] to-[#d69e2e]" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            <div className="relative py-16 px-8 md:py-20 md:px-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4" />
                  Join Our Community
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0a0a0f] mb-4 font-serif">
                  Stay Updated with Latest Arrivals
                </h2>
                <p className="text-[#0a0a0f]/80 text-lg mb-8 max-w-xl mx-auto">
                  Subscribe to our newsletter and get 10% off your first order, plus exclusive access to new releases.
                </p>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0a0a0f]/40" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-[#0a0a0f] placeholder:text-[#0a0a0f]/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-4 rounded-xl bg-[#0a0a0f] text-white font-semibold hover:bg-[#0a0a0f]/90 transition-all flex items-center justify-center gap-2"
                  >
                    {subscribed ? (
                      <>
                        <Check className="w-5 h-5" />
                        Subscribed!
                      </>
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
                <p className="text-[#0a0a0f]/60 text-sm mt-4">
                  No spam, unsubscribe at any time.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-24 bg-[#12121a]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d69e2e]/10 border border-[#d69e2e]/30 text-[#d69e2e] text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                SmartTime App
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-serif">
                Control Your Watch with Our Mobile App
              </h2>
              <p className="text-[#a0aec0] text-lg mb-8 leading-relaxed">
                Sync your data, customize watch faces, track your fitness goals, and receive smart notifications - all from your smartphone.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Real-time health metrics sync",
                  "100+ customizable watch faces",
                  "GPS tracking for outdoor activities",
                  "Smart notification management",
                ].map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-white"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#d69e2e]/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-[#d69e2e]" />
                    </div>
                    {feature}
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl hover:bg-white/90 transition-colors">
                  <span className="text-2xl">🍎</span>
                  <div className="text-left">
                    <p className="text-xs text-[#0a0a0f]/60">Download on</p>
                    <p className="font-semibold text-[#0a0a0f]">App Store</p>
                  </div>
                </button>
                <button className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl hover:bg-white/90 transition-colors">
                  <span className="text-2xl">▶️</span>
                  <div className="text-left">
                    <p className="text-xs text-[#0a0a0f]/60">Get it on</p>
                    <p className="font-semibold text-[#0a0a0f]">Google Play</p>
                  </div>
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-[#d69e2e]/30 to-transparent rounded-full blur-3xl" />
                <Image
                  src="https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600"
                  alt="SmartTime App"
                  fill
                  className="object-contain relative z-10"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-[#1a1a24] rounded-3xl p-12 lg:p-16 border border-[#2d3748]">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-serif">
                  Need Help Choosing?
                </h2>
                <p className="text-[#a0aec0] text-lg mb-8">
                  Our experts are here to help you find the perfect smart watch for your needs.
                </p>
                <div className="space-y-4">
                  <a href="tel:+923001234567" className="flex items-center gap-4 p-4 bg-[#12121a] rounded-xl border border-[#2d3748] hover:border-[#d69e2e]/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-[#d69e2e]/10 flex items-center justify-center">
                      <Phone className="w-6 h-6 text-[#d69e2e]" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Call Us</p>
                      <p className="text-[#a0aec0]">+92 300 123 4567</p>
                    </div>
                  </a>
                  <a href="mailto:support@smarttime.store" className="flex items-center gap-4 p-4 bg-[#12121a] rounded-xl border border-[#2d3748] hover:border-[#d69e2e]/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-[#d69e2e]/10 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-[#d69e2e]" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Email Us</p>
                      <p className="text-[#a0aec0]">support@smarttime.store</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 p-4 bg-[#12121a] rounded-xl border border-[#2d3748]">
                    <div className="w-12 h-12 rounded-full bg-[#d69e2e]/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-[#d69e2e]" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Visit Store</p>
                      <p className="text-[#a0aec0]">123 Tech Street, Karachi</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-center"
              >
                <Link
                  href="/contact"
                  className="group relative w-48 h-48 rounded-full bg-gradient-to-br from-[#d69e2e] to-[#b7791f] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <div className="absolute inset-2 rounded-full bg-[#1a1a24] flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-[#d69e2e]/20 flex items-center justify-center mx-auto mb-2 group-hover:bg-[#d69e2e] transition-colors">
                        <ArrowRight className="w-6 h-6 text-[#d69e2e] group-hover:text-[#0a0a0f]" />
                      </div>
                      <span className="text-white font-semibold">Contact Us</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
