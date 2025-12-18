"use client";

import Link from "next/link";
import { Watch, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, CreditCard, Truck, Shield, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/collection", label: "All Watches" },
    { href: "/collection?category=fitness", label: "Fitness Watches" },
    { href: "/collection?category=luxury", label: "Luxury Collection" },
    { href: "/collection?category=sports", label: "Sports Watches" },
    { href: "/collection?category=kids", label: "Kids Watches" },
  ];

  const customerService = [
    { href: "/track-order", label: "Track Order" },
    { href: "/shipping", label: "Shipping Info" },
    { href: "/returns", label: "Returns & Exchange" },
    { href: "/warranty", label: "Warranty" },
    { href: "/faq", label: "FAQ" },
  ];

  const company = [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/blog", label: "Blog" },
    { href: "/careers", label: "Careers" },
    { href: "/privacy", label: "Privacy Policy" },
  ];

  const trustBadges = [
    { icon: Truck, label: "Free Shipping", sublabel: "On orders over ₨10,000" },
    { icon: Shield, label: "Warranty", sublabel: "1-2 Year Coverage" },
    { icon: Clock, label: "24/7 Support", sublabel: "Always here to help" },
    { icon: CreditCard, label: "Secure Payment", sublabel: "100% Protected" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0a0a0f] border-t border-[#2d3748]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1a365d] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d69e2e]/20 rounded-full blur-[150px]" />
      </div>

      {/* Trust Badges */}
      <div className="relative border-b border-[#2d3748]">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-[#12121a] border border-[#2d3748]">
                <div className="w-12 h-12 rounded-full bg-[#d69e2e]/10 flex items-center justify-center">
                  <badge.icon className="w-6 h-6 text-[#d69e2e]" />
                </div>
                <div>
                  <p className="font-semibold text-white">{badge.label}</p>
                  <p className="text-sm text-[#718096]">{badge.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d69e2e] to-[#b7791f] flex items-center justify-center">
                <Watch className="w-6 h-6 text-[#0a0a0f]" />
              </div>
              <div>
                <span className="text-xl font-bold text-white font-serif">SmartTime</span>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#d69e2e]">Premium Watches</p>
              </div>
            </Link>
            <p className="text-[#a0aec0] mb-6 max-w-sm leading-relaxed">
              Pakistan&apos;s premier destination for premium smart watches. Experience cutting-edge technology with elegant design for the modern lifestyle.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="tel:+923001234567" className="flex items-center gap-3 text-[#a0aec0] hover:text-[#d69e2e] transition-colors">
                <Phone className="w-5 h-5" />
                <span>+92 300 1234567</span>
              </a>
              <a href="mailto:support@smarttime.pk" className="flex items-center gap-3 text-[#a0aec0] hover:text-[#d69e2e] transition-colors">
                <Mail className="w-5 h-5" />
                <span>support@smarttime.pk</span>
              </a>
              <div className="flex items-center gap-3 text-[#a0aec0]">
                <MapPin className="w-5 h-5" />
                <span>Lahore, Punjab, Pakistan</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#1a1a24] border border-[#2d3748] flex items-center justify-center text-[#a0aec0] hover:text-[#d69e2e] hover:border-[#d69e2e] hover:bg-[#d69e2e]/10 transition-all duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Shop</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#a0aec0] hover:text-[#d69e2e] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Support</h3>
            <ul className="space-y-3">
              {customerService.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#a0aec0] hover:text-[#d69e2e] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Company</h3>
            <ul className="space-y-3">
              {company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#a0aec0] hover:text-[#d69e2e] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-12 border-t border-[#2d3748]">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-3 font-serif">Stay Updated</h3>
            <p className="text-[#a0aec0] mb-6">
              Subscribe to get exclusive deals, new releases, and smart watch tips.
            </p>
            <form className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl bg-[#1a1a24] border border-[#2d3748] text-white placeholder-[#718096] focus:outline-none focus:border-[#d69e2e] transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#d69e2e]/30 transition-all duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-[#2d3748]">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#718096] text-sm">
              © {currentYear} SmartTime Pakistan. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-[#718096] hover:text-[#d69e2e] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-[#718096] hover:text-[#d69e2e] transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-[#718096] hover:text-[#d69e2e] transition-colors">
                Sitemap
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#718096] text-sm">We Accept:</span>
              <div className="flex items-center gap-2">
                {["Visa", "Mastercard", "JazzCash", "EasyPaisa"].map((method) => (
                  <span key={method} className="px-2 py-1 bg-[#1a1a24] rounded text-xs text-[#a0aec0] border border-[#2d3748]">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
