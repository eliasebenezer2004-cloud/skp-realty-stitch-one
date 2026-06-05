"use client";
import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const heroBg = "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=80";
const founderImg = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80";
const officeImg = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80";

export default function AboutPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img src={heroBg} alt="Modern architecture" className="w-full h-full object-cover img-cover" />
            <div className="absolute inset-0 bg-navy-deep/60" />
          </div>
          <div className="relative z-10 text-center max-w-3xl mx-auto px-gutter">
            <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Our Story</span>
            <h1 className="font-heading text-[clamp(2rem,5vw,4rem)] font-normal text-white mt-3 mb-4 leading-tight">
              Building Trust<br />
              <span className="italic text-gold-brushed">Since 2002</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">From a small office in Thillai Nagar to Trichy&apos;s most trusted real estate brand — our journey has always been about people, not properties.</p>
          </div>
        </section>

        {/* Stats overlay */}
        <section className="relative z-20 -mt-20">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
              <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
              <span>/</span>
              <span className="text-navy-deep font-medium">About</span>
            </nav>
            <div className="bg-navy-deep rounded-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-xl">
              {[
                { num: "22+", label: "Years of Excellence" },
                { num: "500+", label: "Happy Families" },
                { num: "25+", label: "Projects Delivered" },
                { num: "1.2M+", label: "Sq.Ft. Developed" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-heading text-3xl lg:text-4xl font-bold text-gold-brushed">{s.num}</div>
                  <div className="text-white/50 text-xs tracking-widest uppercase mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="text-center mb-12">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Our Values</span>
              <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-normal text-navy-deep mt-2">What We Stand For</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Uncompromising Transparency", desc: "Every property undergoes rigorous title verification. No hidden clauses, no surprises — just honest dealings." },
                { title: "Curated Excellence", desc: "We don't list everything. We select properties that meet our exacting standards for quality, location, and value." },
                { title: "Local Mastery", desc: "With 22+ years in Trichy, we know every neighbourhood, every corridor, and every growth opportunity." },
              ].map((v, i) => (
                <div key={v.title} className={`p-8 rounded-xl ${i === 1 ? "bg-navy-deep text-white" : "bg-white border border-outline-variant/20"}`}>
                  <div className="w-12 h-1 rounded-full bg-gold-brushed mb-6" />
                  <h3 className={`font-heading font-semibold text-lg mb-3 ${i === 1 ? "text-white" : "text-navy-deep"}`}>{v.title}</h3>
                  <p className={`text-sm leading-relaxed ${i === 1 ? "text-white/70" : "text-on-surface-variant"}`}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="py-12 lg:py-section-gap bg-surface-container-low">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative">
                  <img src={founderImg} alt="Founder" className="w-full h-[300px] lg:h-[450px] object-cover rounded-xl shadow-lg img-cover" />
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
                <p className="font-heading font-semibold text-navy-deep">K. Senthil Kumar</p>
                <p className="text-sm text-on-surface-variant">Founder & Managing Director</p>
              </div>
            </div>
          </div>
        </section>

        {/* Office */}
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Our Office</span>
                <h2 className="font-heading text-3xl font-normal text-navy-deep mt-2 mb-4">Visit Our Consultancy</h2>
                <p className="text-on-surface-variant leading-relaxed mb-6">Step into our Thillai Nagar office for a private consultation. Our team is ready to understand your requirements and guide you towards the perfect property.</p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="text-gold-brushed mt-0.5">📍</span>
                    <span className="text-on-surface-variant">10, Thillai Nagar Main Road, Trichy — 620018</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-brushed mt-0.5">🕐</span>
                    <span className="text-on-surface-variant">Mon — Sat: 9 AM to 7 PM | Sun: 10 AM to 2 PM</span>
                  </div>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src={officeImg} alt="Consultancy Office" className="w-full h-[220px] lg:h-[350px] object-cover img-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 lg:py-section-gap bg-navy-deep">
          <div className="max-w-[1280px] mx-auto px-gutter text-center">
            <h2 className="font-heading text-3xl lg:text-4xl font-normal text-white mb-4">Begin Your Journey</h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">Schedule a no-obligation consultation with our senior advisors.</p>
            <Link href="/contact" className="inline-flex px-8 py-3.5 gold-gradient text-white font-semibold rounded-lg text-sm tracking-wide hover:opacity-90 transition-all">
              Get in Touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
