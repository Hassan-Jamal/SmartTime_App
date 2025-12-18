"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, User, Watch, Search, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/cart-context";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { items } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/collection", label: "Smart Watches" },
    { href: "/collection?category=fitness", label: "Fitness" },
    { href: "/collection?category=luxury", label: "Luxury" },
    { href: "/collection?category=sports", label: "Sports" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 glass-effect shadow-lg"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d69e2e] to-[#b7791f] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_30px_rgba(214,158,46,0.4)] transition-all duration-300">
                  <Watch className="w-6 h-6 text-[#0a0a0f]" />
                </div>
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#d69e2e] to-[#1a365d] opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white font-serif">
                  SmartTime
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#d69e2e]">
                  Premium Watches
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link relative group"
                >
                  <span>{item.label}</span>
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-[#d69e2e] group-hover:w-full group-hover:left-0 transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2.5 rounded-full text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden sm:flex p-2.5 rounded-full text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
              >
                <Heart className="w-5 h-5" />
              </Link>

              {/* Account */}
              <Link
                href="/account"
                className="hidden sm:flex p-2.5 rounded-full text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2.5 rounded-full text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
              >
                <ShoppingCart className="w-5 h-5" />
                {items.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[#d69e2e] text-[#0a0a0f] text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {items.length}
                  </motion.span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-full text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 bg-[#12121a] border-l border-[#2d3748] shadow-2xl"
            >
              <div className="p-6 pt-24">
                <div className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 p-4 rounded-xl text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
                    >
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-[#2d3748]">
                  <Link
                    href="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-4 rounded-xl text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
                  >
                    <User className="w-5 h-5" />
                    <span className="font-medium">My Account</span>
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-4 rounded-xl text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
                  >
                    <Heart className="w-5 h-5" />
                    <span className="font-medium">Wishlist</span>
                  </Link>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-32"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setIsSearchOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              className="relative w-full max-w-2xl mx-4 bg-[#1a1a24] rounded-2xl border border-[#2d3748] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-4 p-4">
                <Search className="w-6 h-6 text-[#d69e2e]" />
                <input
                  type="text"
                  placeholder="Search smart watches..."
                  className="flex-1 bg-transparent text-lg text-white placeholder-[#718096] outline-none"
                  autoFocus
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 rounded-full hover:bg-[#2d3748] transition-colors"
                >
                  <X className="w-5 h-5 text-[#a0aec0]" />
                </button>
              </div>
              <div className="border-t border-[#2d3748] p-4">
                <p className="text-sm text-[#718096]">Popular searches</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {["Fitness Watch", "GPS Watch", "Luxury", "Sports", "Kids Watch"].map((term) => (
                    <Link
                      key={term}
                      href={`/collection?search=${encodeURIComponent(term)}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="px-4 py-2 rounded-full bg-[#242432] text-sm text-[#a0aec0] hover:text-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
                    >
                      {term}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Spacer */}
      <div className="h-24" />
    </>
  );
}
