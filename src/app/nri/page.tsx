"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function NRIPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative h-screen min-h-[600px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80" alt="Luxury villa" className="w-full h-full object-cover scale-105 img-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/80 to-navy-deep/40" />
          </div>
          <div className="relative z-10 max-w-[1280px] mx-auto px-gutter w-full">
            <div className="max-w-2xl">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">NRI Services</span>
              <h1 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-normal text-white mt-3 mb-6 leading-tight">
                Your Home in Trichy,<br />
                <span className="italic text-gold-brushed">Wherever You Are</span>
              </h1>
              <p className="text-white/70 text-lg max-w-xl mb-10 leading-relaxed">Designed exclusively for the global Indian. Complete remote property solutions with legal, financial, and concierge support across every time zone.</p>
              <div className="flex flex-wrap gap-4">
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 gold-gradient text-white font-semibold rounded-lg text-sm hover:opacity-90 transition-all">Chat with NRI Desk</a>
                <a href="/contact" className="px-8 py-3.5 border border-white/30 text-white rounded-lg text-sm hover:bg-white/10 transition-all">Schedule a Call</a>
              </div>
            </div>
          </div>
        </section>

        {/* Why NRI choose us */}
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-8">
              <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
              <span>/</span>
              <span className="text-navy-deep font-medium">NRI Desk</span>
            </nav>
            <div className="text-center mb-12">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Why NRIs Choose Us</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-normal text-navy-deep mt-2">Trusted by the Global Indian</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Remote Concierge", desc: "Video property tours, digital document sharing, e-signatures — we bring Trichy to your screen, anywhere in the world." },
                { title: "Legal Assurance", desc: "Our legal team verifies every title deed, encumbrance certificate, and approval. Zero compromise on due diligence." },
                { title: "End-to-End Management", desc: "From POA registration to property tax payments, we manage your asset lifecycle so you don't have to." },
              ].map((c) => (
                <div key={c.title} className="p-6 rounded-xl border border-outline-variant/20 bg-white card-hover">
                  <div className="w-10 h-0.5 bg-gold-brushed mb-4" />
                  <h3 className="font-heading font-semibold text-lg text-navy-deep mb-2">{c.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Concierge */}
        <section className="py-12 lg:py-section-gap bg-navy-deep text-white">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-12 h-0.5 bg-gold-brushed mb-4" />
                <h2 className="font-heading text-3xl font-normal mb-6">NRI Concierge<br /><span className="text-gold-brushed">Management</span></h2>
                <div className="space-y-4">
                  {[
                    "Dedicated relationship manager for every NRI client",
                    "Remote property viewing via live video calls",
                    "Power of Attorney facilitation and notarization",
                    "Document verification by our in-house legal team",
                    "Bank loan assistance for NRI buyers",
                    "Post-purchase property management services",
                  ].map((f) => (
                    <div key={f} className="flex items-start gap-3 text-sm">
                      <span className="text-gold-brushed mt-0.5">✓</span>
                      <span className="text-white/70">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" alt="Consultancy office" className="w-full h-[250px] lg:h-[400px] object-cover img-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Market Intelligence */}
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="text-center mb-12">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Market Intelligence</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-normal text-navy-deep mt-2">Trichy Growth Spotlight</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { num: "₹ 2,800/sq.ft", label: "Avg. Villa Price", sub: "Navalpattu corridor" },
                { num: "+18%", label: "Annual Appreciation", sub: "Airport zone" },
                { num: "₹ 1,200/sq.ft", label: "Avg. Plot Price", sub: "Thuvakudi" },
                { num: "3M+", label: "Airport Capacity", sub: "Post-expansion" },
              ].map((m) => (
                <div key={m.label} className="p-6 bg-surface-container-low rounded-xl text-center">
                  <div className="font-heading text-2xl font-bold text-gold-brushed mb-1">{m.num}</div>
                  <p className="font-semibold text-navy-deep text-sm">{m.label}</p>
                  <p className="text-xs text-on-surface-variant mt-1">{m.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="p-8 bg-white border border-outline-variant/20 rounded-xl">
                <h3 className="font-heading font-semibold text-xl text-navy-deep mb-4">Infrastructure Narrative</h3>
                <div className="space-y-4">
                  {[
                    { title: "Airport Expansion", desc: "New International Terminal increasing capacity to 3M+ passengers." },
                    { title: "Highway Connectivity", desc: "Chennai-Trichy-Madurai economic corridor driving logistics growth." },
                    { title: "IT Corridor", desc: "Rapid expansion of IT parks and SEZs attracting global firms." },
                  ].map((infra) => (
                    <div key={infra.title} className="border-l-2 border-gold-brushed pl-4">
                      <h4 className="font-semibold text-navy-deep text-sm">{infra.title}</h4>
                      <p className="text-xs text-on-surface-variant mt-1">{infra.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80" alt="Trichy cityscape" className="w-full h-full object-cover img-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Advisory Journey */}
        <section className="py-12 lg:py-section-gap bg-surface-container-low">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="text-center mb-12">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Advisory Journey</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-normal text-navy-deep mt-2">How It Works</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Connect", desc: "Reach out via WhatsApp, call, or form. We'll schedule your first consultation within 24 hours." },
                { step: "02", title: "Curate", desc: "We hand-pick properties matching your criteria and share detailed digital portfolios." },
                { step: "03", title: "Verify", desc: "Our legal team conducts thorough title checks while you review from abroad." },
                { step: "04", title: "Acquire", desc: "We manage POA, registration, and handover. You receive your property documents digitally." },
              ].map((s) => (
                <div key={s.step} className="text-center p-6">
                  <div className="w-14 h-14 mx-auto rounded-full bg-navy-deep text-gold-brushed flex items-center justify-center font-heading font-bold text-lg mb-4">{s.step}</div>
                  <h3 className="font-heading font-semibold text-lg text-navy-deep mb-2">{s.title}</h3>
                  <p className="text-sm text-on-surface-variant">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 lg:py-section-gap bg-navy-deep">
          <div className="max-w-[1280px] mx-auto px-gutter text-center">
            <h2 className="font-heading text-3xl lg:text-4xl font-normal text-white mb-4">Ready to Invest from Abroad?</h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">Our NRI desk is available across time zones. Reach out and let's begin your journey.</p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex px-8 py-3.5 gold-gradient text-white font-semibold rounded-lg text-sm hover:opacity-90 transition-all">Chat with NRI Desk</a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab label="Chat with NRI Desk" />
    </>
  );
}
