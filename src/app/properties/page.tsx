"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { properties } from "@/data/properties";

const catalogHero = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80";

function parsePrice(price: string): number {
  const num = parseFloat(price.replace(/[₹,\s]/g, ""));
  if (price.includes("Cr")) return num * 10000000;
  if (price.includes("L")) return num * 100000;
  return num;
}

const allTypes = ["All", ...new Set(properties.map((p) => p.type))];
const allStatuses = ["All", ...new Set(properties.map((p) => p.status))];
const allLocations = ["All", ...new Set(properties.map((p) => p.location))];

export default function PropertiesPage() {
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [location, setLocation] = useState("All");
  const [sort, setSort] = useState("default");
  const [view, setView] = useState<"grid" | "list">("grid");

  let filtered = properties.filter((p) => {
    if (type !== "All" && p.type !== type) return false;
    if (status !== "All" && p.status !== status) return false;
    if (location !== "All" && p.location !== location) return false;
    return true;
  });

  if (sort === "price-low") filtered = [...filtered].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
  if (sort === "price-high") filtered = [...filtered].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));

  return (
    <>
      <Navbar />
      <main>
        <section className="relative h-[60vh] min-h-[450px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img src={catalogHero} alt="Luxury properties" className="w-full h-full object-cover opacity-70 img-cover" />
            <div className="absolute inset-0 bg-navy-deep/70" />
          </div>
          <div className="relative z-10 text-center max-w-3xl mx-auto px-gutter">
            <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Our Portfolio</span>
            <h1 className="font-heading text-[clamp(2rem,5vw,4rem)] font-normal text-white mt-3 mb-4">Premium Properties</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Every property in our portfolio is hand-selected for quality, location, and investment potential.</p>
          </div>
        </section>

        <section className="max-w-[1280px] mx-auto px-gutter pt-4 pb-8">
          <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
            <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
            <span>/</span>
            <span className="text-navy-deep font-medium">Properties</span>
          </nav>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="flex flex-wrap gap-2 flex-1">
              {[
                { val: type, set: setType, options: allTypes, label: "Type" },
                { val: status, set: setStatus, options: allStatuses, label: "Status" },
                { val: location, set: setLocation, options: allLocations, label: "Location" },
              ].map((f) => (
                <select key={f.label} value={f.val} onChange={(e) => f.set(e.target.value)} className="px-4 py-3 bg-white border border-outline-variant/30 rounded-lg text-sm text-on-surface font-body focus:outline-none focus:border-navy-deep min-h-[44px]">
                  <option value="All">All {f.label}s</option>
                  {f.options.filter((o) => o !== "All").map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ))}
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-4 py-3 bg-white border border-outline-variant/30 rounded-lg text-sm text-on-surface font-body focus:outline-none focus:border-navy-deep min-h-[44px]">
                <option value="default">Default Sort</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
            <div className="flex gap-1 border border-outline-variant/30 rounded-lg p-1">
              <button onClick={() => setView("grid")} className={`w-11 h-11 flex items-center justify-center rounded ${view === "grid" ? "bg-navy-deep text-white" : "text-on-surface-variant hover:bg-gray-100"}`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" /></svg>
              </button>
              <button onClick={() => setView("list")} className={`w-11 h-11 flex items-center justify-center rounded ${view === "list" ? "bg-navy-deep text-white" : "text-on-surface-variant hover:bg-gray-100"}`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 5h16v2H4V5zm0 6h16v2H4v-2zm0 6h16v2H4v-2z" /></svg>
              </button>
            </div>
          </div>

          <p className="text-sm text-on-surface-variant mb-6">{filtered.length} properties found</p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-on-surface-variant">No properties match your filters.</p>
              <button onClick={() => { setType("All"); setStatus("All"); setLocation("All"); setSort("default"); }} className="mt-4 text-gold-brushed text-sm underline py-3 px-4 min-h-[44px]">Clear all filters</button>
            </div>
          ) : view === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <Link key={p.slug} href={`/properties/${p.slug}`} className="group bg-white rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-outline-variant/20 card-hover">
                  <div className="relative h-56 overflow-hidden">
                    <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    {p.badge && <span className="absolute top-3 left-3 px-3 py-1 bg-navy-deep text-gold-brushed text-[10px] font-bold uppercase tracking-widest rounded-sm">{p.badge}</span>}
                    <span className={`absolute top-3 right-3 px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm ${p.status === "Ready to Occupy" ? "bg-green-500 text-white" : p.status === "Under Construction" ? "bg-amber-500 text-white" : "bg-gold-brushed text-navy-deep"}`}>{p.status}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-2">
                      <span>{p.location}</span>
                      <span>·</span>
                      <span>{p.type}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-navy-deep mb-1">{p.title}</h3>
                    <p className="text-sm text-on-surface-variant line-clamp-2 mb-3">{p.tagline}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-on-surface-variant">
                        {p.beds && <span>{p.beds} BHK</span>}
                        <span>{p.area}</span>
                      </div>
                      <span className="font-heading font-bold text-gold-brushed">{p.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((p) => (
                <Link key={p.slug} href={`/properties/${p.slug}`} className="group flex flex-col sm:flex-row bg-white rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-outline-variant/20 card-hover">
                  <div className="sm:w-80 h-52 sm:h-auto relative overflow-hidden">
                    <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    {p.badge && <span className="absolute top-3 left-3 px-3 py-1 bg-navy-deep text-gold-brushed text-[10px] font-bold uppercase tracking-widest rounded-sm">{p.badge}</span>}
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-1">
                        <span>{p.location}</span><span>·</span><span>{p.type}</span><span>·</span>
                        <span className={p.status === "Ready to Occupy" ? "text-green-600" : p.status === "Under Construction" ? "text-amber-600" : "text-gold-brushed"}>{p.status}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-navy-deep">{p.title}</h3>
                      <p className="text-sm text-on-surface-variant mt-1 line-clamp-2">{p.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-outline-variant/20">
                      <div className="flex gap-4 text-sm text-on-surface-variant">
                        {p.beds && <span>{p.beds} Bedrooms</span>}
                        <span>{p.area}</span>
                      </div>
                      <span className="font-heading font-bold text-xl text-gold-brushed">{p.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
