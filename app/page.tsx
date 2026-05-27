"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Search,
  Bell,
  User,
  ShoppingCart,
  Heart,
  Star,
  ChevronRight,
} from "lucide-react";

const products = [
  {
    title: "Neo Headphones",
    price: "$129",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Cyber Keyboard",
    price: "$89",
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Smart Watch",
    price: "$199",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Gaming Setup",
    price: "$599",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#0b0b0f] text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-fuchsia-500/20 blur-3xl rounded-full" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-2xl">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 flex items-center justify-center font-black text-black">
              N
            </div>

            <div>
              <h1 className="text-2xl font-black">
                NOVAMART
              </h1>

              <p className="text-xs text-zinc-400">
                futuristic ecommerce
              </p>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex items-center gap-8 text-zinc-300">
            <a href="#" className="hover:text-white transition">
              Home
            </a>

            <a href="#" className="hover:text-white transition">
              Products
            </a>

            <a href="#" className="hover:text-white transition">
              Categories
            </a>

            <a href="#" className="hover:text-white transition">
              Contact
            </a>
          </nav>

          {/* ICONS */}
          <div className="hidden md:flex items-center gap-5">

            <button className="hover:text-cyan-400 transition">
              <Bell />
            </button>

            <button className="hover:text-cyan-400 transition">
              <Heart />
            </button>

            <button className="hover:text-cyan-400 transition">
              <ShoppingCart />
            </button>

            <button className="hover:text-cyan-400 transition">
              <User />
            </button>

          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden px-6 pb-6 flex flex-col gap-5 text-zinc-300"
          >
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">Categories</a>
            <a href="#">Contact</a>
          </motion.div>
        )}

      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 text-sm"
            >
              FUTURE SHOPPING EXPERIENCE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mt-8 text-6xl md:text-8xl font-black leading-tight"
            >
              The Future
              <br />
              Of Shopping
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-zinc-400 text-lg leading-relaxed max-w-xl"
            >
              Explore premium futuristic gadgets, modern accessories,
              and high-end tech products with immersive UI experience.
            </motion.p>

            {/* SEARCH */}
            <div className="mt-10 flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-4 max-w-xl">

              <Search className="text-zinc-400" />

              <input
                type="text"
                placeholder="Search futuristic products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none w-full text-white placeholder:text-zinc-500"
              />

            </div>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-5">

              <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition">
                Explore Products
              </button>

              <button className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition">
                Watch Demo
              </button>

            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-6 mt-16">

              {[
                ["120K+", "Users"],
                ["4.9★", "Rating"],
                ["24/7", "Support"],
              ].map((item, index) => (
                <div key={index}>
                  <h2 className="text-3xl font-black">
                    {item[0]}
                  </h2>

                  <p className="text-zinc-500 mt-1">
                    {item[1]}
                  </p>
                </div>
              ))}

            </div>

          </div>

          {/* RIGHT */}
          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="relative"
          >

            <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-3xl p-8 shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
                alt="hero"
                className="rounded-3xl h-[500px] w-full object-cover"
              />

            </div>

          </motion.div>

        </div>

      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 mt-32">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-5xl font-black">
              Trending Products
            </h2>

            <p className="mt-4 text-zinc-400">
              Most popular futuristic products this week.
            </p>
          </div>

          <button className="hidden md:flex items-center gap-2 text-cyan-400">
            View All
            <ChevronRight size={18} />
          </button>

        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-16">

          {filteredProducts.map((product, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="rounded-[32px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-3xl"
            >

              <div className="relative">

                <img
                  src={product.image}
                  alt={product.title}
                  className="h-72 w-full object-cover"
                />

                <button className="absolute top-5 right-5 w-12 h-12 rounded-2xl bg-black/50 backdrop-blur-xl flex items-center justify-center">
                  <Heart size={20} />
                </button>

              </div>

              <div className="p-6">

                <div className="flex items-center gap-1 text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>

                <h3 className="mt-4 text-2xl font-bold">
                  {product.title}
                </h3>

                <p className="mt-2 text-zinc-400">
                  Premium futuristic technology product.
                </p>

                <div className="mt-6 flex items-center justify-between">

                  <span className="text-3xl font-black">
                    {product.price}
                  </span>

                  <button className="px-5 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition">
                    Buy Now
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-6 mt-32 pb-24">

        <div className="rounded-[40px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 backdrop-blur-3xl p-10 md:p-20 text-center">

          <h2 className="text-5xl md:text-6xl font-black">
            Stay Updated
          </h2>

          <p className="mt-6 text-zinc-300 text-lg max-w-2xl mx-auto">
            Subscribe to receive futuristic product updates,
            exclusive offers, and premium tech news.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-5 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-2xl bg-black/40 border border-white/10 outline-none w-full md:w-[400px]"
            />

            <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition">
              Subscribe
            </button>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-zinc-500">
        © 2026 NOVAMART — futuristic ecommerce prototype.
      </footer>

    </main>
  );
}