"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { properties, locations, testimonials } from "@/data/properties";

const heroBg = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80";
const founderImg = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80";
const signature = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60' viewBox='0 0 200 60'%3E%3Cpath d='M20 45 C30 20, 50 15, 60 30 C70 45, 80 25, 90 35 C100 45, 110 20, 120 30 C130 40, 140 15, 150 25 C160 35, 170 20, 180 30' stroke='%23D4AF37' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3Ctext x='30' y='55' font-family='Georgia,serif' font-size='14' fill='%230B2545'%3ESenthil Kumar%3C/text%3E%3C/svg%3E";
const officeImg = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        const duration = 1500;
        const steps = 60;
        const increment = end / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);

  return <div ref={ref} className="font-heading text-3xl lg:text-4xl font-bold text-white">{count}{suffix}</div>;
}

export default function HomePage() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".animate-on-scroll").forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const featured = properties.filter((p) => p.featured);
  const allProps = properties;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={heroBg} alt="Luxury villa at twilight" className="w-full h-full object-cover hero-zoom img-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/70 via-navy-deep/40 to-transparent" />
          </div>
          <div className="relative z-10 max-w-[1440px] mx-auto px-[var(--spacing-gutter)] w-full">
            <div className="max-w-3xl">
              <span className="text-gold-brushed font-body text-sm tracking-[0.3em] uppercase mb-4 block">Premium Real Estate — Trichy</span>
              <h1 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.1] text-white mb-6">
                Where Tradition<br />
                <span className="italic text-gold-brushed">Meets Investment</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
                Trichy&apos;s most trusted name in premium real estate. Curated properties, NRI expertise, and a century of local knowledge.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/properties" className="px-8 py-3.5 gold-gradient text-white font-semibold rounded-lg text-sm tracking-wide hover:opacity-90 transition-all">
                  Explore Properties
                </Link>
                <Link href="/nri" className="px-8 py-3.5 border border-white/30 text-white rounded-lg text-sm tracking-wide hover:bg-white/10 transition-all">
                  NRI Services
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
            <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Stats */}
        <section className="relative -mt-16 z-20">
          <div className="max-w-[1280px] mx-auto px-[var(--spacing-gutter)]">
            <div className="bg-navy-deep rounded-xl py-8 px-8 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-[0_30px_60px_-15px_rgba(11,37,69,0.3)]">
              <div className="text-center"><CountUp end={500} suffix="+" /><div className="text-white/60 text-xs tracking-widest uppercase mt-1">Families Served</div></div>
              <div className="text-center"><CountUp end={25} suffix="+" /><div className="text-white/60 text-xs tracking-widest uppercase mt-1">Premium Projects</div></div>
              <div className="text-center"><CountUp end={10} suffix="+" /><div className="text-white/60 text-xs tracking-widest uppercase mt-1">Prime Locations</div></div>
              <div className="text-center"><CountUp end={100} suffix="%" /><div className="text-white/60 text-xs tracking-widest uppercase mt-1">Clear Titles</div></div>
            </div>
          </div>
        </section>

        {/* Curated Masterpieces */}
        <section className="py-12 lg:py-[160px]">
          <div className="max-w-[1440px] mx-auto px-gutter">
            <div className="flex justify-between items-end mb-12 lg:mb-16">
              <div>
                <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Curated Collection</span>
                <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-normal text-navy-deep mt-2">Our Masterpieces</h2>
              </div>
              <Link href="/properties" className="hidden md:inline-flex text-navy-deep font-body text-sm tracking-wide border-b border-navy-deep pb-0.5 hover:text-gold-brushed hover:border-gold-brushed transition-colors">
                View All Properties →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6">
              {featured.slice(0, 3).map((p, i) => (
                <Link key={p.slug} href={`/properties/${p.slug}`} className={`group relative overflow-hidden rounded-xl card-hover ${i === 0 ? "lg:col-span-8 lg:row-span-2" : i === 1 ? "lg:col-span-4" : "lg:col-span-4"} ${i === 0 ? "min-h-[300px] lg:min-h-[520px]" : "min-h-[200px] lg:min-h-[250px]"}`}>
                  <img src={p.images[0]} alt={p.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />
                  <div className={`absolute ${i === 0 ? "bottom-0 p-6 lg:p-8" : "bottom-0 p-4 lg:p-5"}`}>
                    {p.badge && <span className="inline-block px-3 py-1 bg-gold-brushed text-navy-deep text-[10px] font-bold uppercase tracking-widest rounded-sm mb-2">{p.badge}</span>}
                    <h3 className={`font-heading text-white font-semibold ${i === 0 ? "text-2xl lg:text-3xl" : "text-lg"}`}>{p.title}</h3>
                    <p className="text-white/60 text-sm mt-1">{p.location} · {p.type} · <span className="text-gold-brushed font-semibold">{p.price}</span></p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Vision */}
        <section className="py-12 lg:py-section-gap bg-surface-container-low">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative">
                  <img src={founderImg} alt="Founder" className="w-full h-[300px] lg:h-[500px] object-cover rounded-xl shadow-lg img-cover" />
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gold-brushed/10 rounded-xl -z-10 hidden lg:block" />
                </div>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Founder&apos;s Vision</span>
                <h2 className="font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal text-navy-deep mt-2 mb-6 leading-tight">
                  A Legacy of Trust,<br />
                  <span className="italic">Built Brick by Brick</span>
                </h2>
                <p className="text-on-surface-variant leading-relaxed mb-6">
                  With over two decades in Trichy&apos;s real estate landscape, I founded SKP Prime Realty on a simple belief — that the right home can transform lives. Every property we curate undergoes rigorous title verification. Every client relationship is built on transparency.
                </p>
                <p className="text-on-surface-variant leading-relaxed mb-6">
                  Today, we serve over 500 families across Trichy, from NRI investors seeking their roots to local families finding their dream home. Our commitment remains unchanged: integrity, local wisdom, and uncompromising quality.
                </p>
                <img src={signature} alt="Signature" className="h-auto max-w-[160px] opacity-40 mb-4" />
                <p className="font-heading font-semibold text-navy-deep">K. Senthil Kumar</p>
                <p className="text-sm text-on-surface-variant">Founder & Managing Director</p>
              </div>
            </div>
          </div>
        </section>

        {/* Growth Hubs */}
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="text-center mb-12">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Strategic Locations</span>
              <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-normal text-navy-deep mt-2">Trichy Growth Hubs</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locations.map((loc) => (
                <Link key={loc.name} href={`/properties?location=${encodeURIComponent(loc.name)}`} className="block bg-white p-6 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-outline-variant/20 card-hover hover:shadow-[0_15px_50px_rgba(0,0,0,0.08)] transition-shadow">
                  <h3 className="font-heading font-semibold text-xl text-navy-deep mb-2">{loc.name}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{loc.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-on-surface-variant">{loc.avgPrice}</span>
                    <span className="text-green-600 font-semibold">{loc.growth}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-12 lg:py-section-gap bg-navy-deep text-white">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="text-center mb-12">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Client Voices</span>
              <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-normal text-white mt-2">Trusted by Families</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t) => (
                <div key={t.name} className="bg-white/5 p-6 rounded-xl border border-white/10">
                  <div className="text-gold-brushed text-2xl mb-3 font-heading">&ldquo;</div>
                  <p className="text-white/70 text-sm leading-relaxed mb-4">{t.text}</p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-white/40">{t.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-12 lg:py-section-gap overflow-hidden">
          <div className="absolute inset-0">
            <img src={officeImg} alt="Architectural background" className="w-full h-full object-cover img-cover" style={{ filter: "brightness(0.3) saturate(0.6)" }} />
          </div>
          <div className="absolute inset-0 bg-navy-deep/60" />
          <div className="relative z-10 max-w-[1280px] mx-auto px-gutter text-center">
            <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-normal text-white mb-4 max-w-2xl mx-auto leading-tight">
              Ready to Find Your <span className="text-gold-brushed">Perfect Property</span>?
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8">Schedule a private consultation with our team. We&apos;ll guide you through every step.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="px-8 py-3.5 gold-gradient text-white font-semibold rounded-lg text-sm tracking-wide hover:opacity-90 transition-all">
                Schedule a Visit
              </Link>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 border border-white/30 text-white rounded-lg text-sm tracking-wide hover:bg-white/10 transition-all flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
