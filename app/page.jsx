"use client";
import { useEffect, useState } from "react";
import React, { useState, useMemo } from "react";
import {
  ShoppingBag,
  Search,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  MessageCircle,
  Check,
  Menu,
  SlidersHorizontal,
  ShieldCheck,
  Globe,
  RotateCcw,
} from "lucide-react";

const [year, setYear] = useState(2027);
    useEffect(() => {
      setYear(new Date().getFullYear());
                    }, []);

/**
 * ============================================================================
 * 1. STORE CONFIGURATION (Customize your WhatsApp number & branding here)
 * ============================================================================
 */
const STORE_CONFIG = {
  brandName: "NOVA",
  whatsappNumber: "94770000000", // Replace with your WhatsApp number (country code + number, no + or spaces)
  currency: "LKR ",
  tagline: "CURATED DROPS. ELEVATED BASICS.",
  announcement: "FREE ISLANDWIDE DELIVERY ON ORDERS OVER LKR 15,000",
};

/**
 * ============================================================================
 * 2. PRODUCTS / DROPS (Add multiple photos inside the `images: [...]` array)
 *    Put your real photos in `public/images/` and use "/images/file.jpg"
 * ============================================================================
 */
const PRODUCTS = [
  {
    id: "nova-001",
    name: "Oversized Boxy Hoodie",
    category: "Hoodies",
    price: 6500,
    badge: "NEW DROP",
    description:
      "Heavyweight 420gsm cotton fleece hoodie with dropped shoulders, boxy silhouette, and double-layered hood.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "nova-002",
    name: "Essential Heavyweight Tee",
    category: "T-Shirts",
    price: 3200,
    badge: "BESTSELLER",
    description:
      "260gsm combed cotton tee with a thick ribbed neckline and relaxed street fit designed for everyday layering.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "nova-003",
    name: "Wide-Leg Cargo Trousers",
    category: "Bottoms",
    price: 5900,
    badge: "LIMITED",
    description:
      "Durable cotton twill cargo pants featuring gusseted utility pockets and adjustable ankle drawcords.",
    sizes: ["28", "30", "32", "34"],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "nova-004",
    name: "Minimal Zip Jacket",
    category: "Outerwear",
    price: 8900,
    badge: "NEW DROP",
    description:
      "Structured matte-finish shell jacket with concealed two-way zipper and breathable mesh lining.",
    sizes: ["M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

const CATEGORIES = ["All", "Hoodies", "T-Shirts", "Bottoms", "Outerwear"];

/**
 * Simple NOVA 10-Petal Emblem SVG
 */
function NovaLogo({ className = "w-7 h-7" }) {
  const petals = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true">
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="50"
          cy="24"
          rx="7"
          ry="20"
          transform={`rotate(${angle} 50 50)`}
          opacity="0.95"
        />
      ))}
      <circle cx="50" cy="50" r="10" />
    </svg>
  );
}

export default function NovaStorePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick View & Multi-Photo State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");

  // Cart State
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedToast, setAddedToast] = useState("");

  // Open Quick View and reset to the 1st photo
  const openQuickView = (product) => {
    setSelectedProduct(product);
    setActiveImageIndex(0);
    setSelectedSize(product.sizes[0] || "");
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Add to Cart
  const addToCart = (product, size) => {
    const chosenSize = size || product.sizes[0] || "One Size";
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.size === chosenSize
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === chosenSize
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, size: chosenSize, qty: 1 }];
    });

    setAddedToast(`${product.name} (${chosenSize}) added to bag`);
    setTimeout(() => setAddedToast(""), 2500);
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const updateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id, size) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Build WhatsApp Order Message
  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} | Size: ${item.size} | Qty: ${item.qty} | ${
          STORE_CONFIG.currency
        }${(item.price * item.qty).toLocaleString()}`
    );

    const message = [
      `Hello ${STORE_CONFIG.brandName}! I would like to place an order:`,
      "",
      ...lines,
      "",
      `Total: ${STORE_CONFIG.currency}${cartSubtotal.toLocaleString()}`,
      "",
      "Please confirm availability and delivery details.",
    ].join("\n");

    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Announcement Bar */}
      <div className="bg-white text-black text-[11px] font-semibold tracking-[0.2em] text-center py-2 px-4">
        {STORE_CONFIG.announcement}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 -ml-2 text-zinc-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <a href="#" className="flex items-center gap-2.5 group">
              <NovaLogo className="w-7 h-7 text-white transition-transform duration-500 group-hover:rotate-45" />
              <span className="text-xl font-bold tracking-[0.25em]">
                {STORE_CONFIG.brandName}
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-xs tracking-[0.18em] uppercase text-zinc-400">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`transition-colors ${
                  selectedCategory === cat
                    ? "text-white font-semibold"
                    : "hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-zinc-950 border border-zinc-800 px-3 py-1.5">
              <Search className="w-3.5 h-3.5 text-zinc-500 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search drops..."
                className="bg-transparent text-xs outline-none w-32 md:w-40 placeholder:text-zinc-600"
              />
            </div>

            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-white hover:text-zinc-300 transition"
              aria-label="Open Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-white text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-900 bg-black px-4 py-4 space-y-3">
            <div className="flex items-center bg-zinc-950 border border-zinc-800 px-3 py-2">
              <Search className="w-4 h-4 text-zinc-500 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search drops..."
                className="bg-transparent text-sm outline-none w-full placeholder:text-zinc-600"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 text-xs uppercase tracking-wider border ${
                    selectedCategory === cat
                      ? "bg-white text-black border-white"
                      : "border-zinc-800 text-zinc-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs tracking-[0.25em] text-zinc-400 uppercase mb-4">
              {STORE_CONFIG.tagline}
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-none mb-6">
              NEW SEASON.
              <br />
              LIMITED DROPS.
            </h1>
            <p className="text-zinc-400 max-w-md text-sm sm:text-base mb-8">
              Minimalist silhouettes engineered for everyday wear. Browse the latest
              release and order directly via WhatsApp in seconds.
            </p>
            <a
              href="#drops"
              className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-zinc-200 transition"
            >
              Shop The Drop <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] bg-zinc-900 overflow-hidden">
              <img
                src={PRODUCTS[0].images[0]}
                alt="Hero look 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] bg-zinc-900 overflow-hidden mt-8">
              <img
                src={PRODUCTS[1].images[0]}
                alt="Hero look 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="border-b border-zinc-900 bg-zinc-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-zinc-400 tracking-wide">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>Premium Quality Checked Drops</span>
          </div>
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-white" />
            <span>Fast Islandwide Delivery</span>
          </div>
          <div className="flex items-center gap-3">
            <RotateCcw className="w-4 h-4 text-white" />
            <span>Easy WhatsApp Order Support</span>
          </div>
        </div>
      </section>

      {/* Drops / Product Grid */}
      <main id="drops" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-500 mb-1">
              Collection
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Latest Drops
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-500 mr-1 flex-shrink-0" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-wider border whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? "bg-white text-black border-white font-semibold"
                    : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-zinc-900">
            <p className="text-zinc-400 text-sm">No drops matched your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group flex flex-col">
                <div
                  onClick={() => openQuickView(product)}
                  className="relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer mb-3"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-white text-black text-[10px] font-bold tracking-[0.15em] px-2.5 py-1">
                      {product.badge}
                    </span>
                  )}
                  {product.images.length > 1 && (
                    <span className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] tracking-wider px-2 py-0.5 backdrop-blur">
                      {product.images.length} photos
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3
                      onClick={() => openQuickView(product)}
                      className="text-sm font-medium cursor-pointer hover:underline"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {product.category}
                    </p>
                  </div>
                  <p className="text-sm font-semibold whitespace-nowrap">
                    {STORE_CONFIG.currency}
                    {product.price.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => openQuickView(product)}
                  className="mt-3 w-full border border-zinc-800 py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-white hover:text-black hover:border-white transition"
                >
                  Quick View / Add
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2 text-white">
            <NovaLogo className="w-5 h-5" />
            <span className="tracking-[0.2em] font-semibold">
              {STORE_CONFIG.brandName}
            </span>
          </div>
          <p>
              © {year} {STORE_CONFIG.brandName}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Quick View Modal with Multi-Photo Gallery */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative bg-zinc-950 border border-zinc-800 max-w-3xl w-full grid md:grid-cols-2 overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 z-10 p-2 bg-black/70 text-white hover:bg-white hover:text-black transition"
              aria-label="Close Quick View"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Gallery Column */}
            <div className="p-4 bg-black flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-900">
                <img
                  src={selectedProduct.images[activeImageIndex]}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {selectedProduct.images.length > 1 && (
                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                  {selectedProduct.images.map((imgUrl, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImageIndex(index)}
                      className={`w-16 h-20 flex-shrink-0 overflow-hidden border-2 transition ${
                        activeImageIndex === index
                          ? "border-white opacity-100"
                          : "border-transparent opacity-50 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${selectedProduct.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                  {selectedProduct.category}
                </p>
                <h2 className="text-2xl font-bold mb-2">
                  {selectedProduct.name}
                </h2>
                <p className="text-lg font-semibold text-white mb-4">
                  {STORE_CONFIG.currency}
                  {selectedProduct.price.toLocaleString()}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Size Selector */}
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.15em] text-zinc-400 mb-2.5">
                    Select Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[44px] px-3 py-2 text-xs font-medium border transition ${
                          selectedSize === size
                            ? "bg-white text-black border-white"
                            : "border-zinc-800 text-zinc-300 hover:border-zinc-500"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => addToCart(selectedProduct, selectedSize)}
                className="w-full bg-white text-black py-3.5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-zinc-200 transition flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Add To Bag
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-out Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 flex flex-col h-full">
            <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em]">
                Your Bag ({cartCount})
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 text-sm">
                  Your bag is currently empty.
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-4 border-b border-zinc-900 pb-4"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-20 h-24 object-cover bg-zinc-900 flex-shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between gap-2">
                          <h3 className="text-sm font-medium">{item.name}</h3>
                          <button
                            onClick={() => removeItem(item.id, item.size)}
                            className="text-zinc-500 hover:text-red-400"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          Size: {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-zinc-800">
                          <button
                            onClick={() => updateQty(item.id, item.size, -1)}
                            className="p-1.5 hover:bg-zinc-900"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.size, 1)}
                            className="p-1.5 hover:bg-zinc-900"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold">
                          {STORE_CONFIG.currency}
                          {(item.price * item.qty).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-zinc-800 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="font-bold text-base">
                    {STORE_CONFIG.currency}
                    {cartSubtotal.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full bg-white text-black py-3.5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-zinc-200 transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order via WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Added Toast */}
      {addedToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-white text-black px-4 py-3 text-xs font-semibold flex items-center gap-2 shadow-xl">
          <Check className="w-4 h-4" />
          {addedToast}
        </div>
      )}
    </div>
  );
}
