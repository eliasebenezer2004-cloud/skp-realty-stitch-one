"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const images = {
  hero: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=80",
  residential: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  plots: "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?auto=format&fit=crop&w=1200&q=80",
  nri: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80",
};

export default function ServicesPage() {
  const services = [
    {
      title: "Luxury Residential",
      desc: "From grand villas in Navalpattu to premium apartments in Thillai Nagar, we curate the finest residential properties in Trichy. Every home is hand-selected for its design, location, and construction quality.",
      img: images.residential,
    },
    {
      title: "Premium Plots & Estates",
      desc: "Land is the foundation of wealth. We offer meticulously verified plots and agricultural estates with clear titles, enabling infrastructure, and strong appreciation potential across Trichy's growth corridors.",
      img: images.plots,
    },
    {
      title: "NRI Advisory Desk",
      desc: "Our dedicated NRI desk handles everything from remote property viewing and power of attorney to documentation and registration. We make it possible for the global Indian to invest in Trichy with confidence.",
      img: images.nri,
    },
  ];

  const steps = [
    { step: "01", title: "Discovery", desc: "We understand your requirements, budget, and investment goals through a detailed consultation." },
    { step: "02", title: "Curation", desc: "Our team hand-picks properties that match your criteria, complete with market intelligence." },
    { step: "03", title: "Execution", desc: "We manage site visits, documentation, legal verification, and negotiations on your behalf." },
    { step: "04", title: "Handover", desc: "From registration to possession, we stay with you until you receive your title deed." },
  ];

  return (
    <>
      <Navbar />
      <main>
        <nav className="max-w-[1280px] mx-auto px-gutter pt-24 pb-0">
          <div className="flex items-center gap-2 text-sm text-on-surface-variant">
            <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
            <span>/</span>
            <span className="text-navy-deep font-medium">Services</span>
          </div>
        </nav>
        <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img src={images.hero} alt="Luxury villa interior" className="w-full h-full object-cover img-cover" />
            <div className="absolute inset-0 bg-navy-deep/65" />
          </div>
          <div className="relative z-10 text-center max-w-3xl mx-auto px-gutter">
            <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Our Services</span>
            <h1 className="font-heading text-[clamp(2rem,5vw,4rem)] font-normal text-white mt-3 mb-4">Concierge Real Estate</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">End-to-end property solutions backed by two decades of Trichy market expertise.</p>
          </div>
        </section>

        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <div className="max-w-2xl mb-12 lg:mb-16">
              <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Our Expertise</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-normal text-navy-deep mt-2">Curated Acquisition</h2>
              <p className="text-on-surface-variant mt-4 leading-relaxed">We don&apos;t just list properties — we curate them. Every property in our portfolio has been personally inspected, legally verified, and strategically selected for its value potential.</p>
            </div>

            <div className="space-y-12 lg:space-y-20">
              {services.map((s, i) => (
                <div key={s.title} className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                  <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="w-12 h-0.5 bg-gold-brushed mb-4" />
                    <h3 className="font-heading text-2xl lg:text-3xl font-normal text-navy-deep mb-4">{s.title}</h3>
                    <p className="text-on-surface-variant leading-relaxed">{s.desc}</p>
                  </div>
                  <div className={`${i % 2 === 1 ? "lg:order-1" : ""} rounded-xl overflow-hidden shadow-lg`}>
                    <img src={s.img} alt={s.title} className="w-full h-[220px] lg:h-[350px] object-cover img-cover" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-12 lg:py-section-gap bg-surface-container-low">
          <div className="max-w-[1280px] mx-auto px-gutter text-center">
            <h2 className="font-heading text-3xl font-normal text-navy-deep mb-8">Institutional Trust</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div><div className="font-heading text-4xl font-bold text-gold-brushed">22+</div><p className="text-sm text-on-surface-variant mt-1">Years of Service</p></div>
              <div><div className="font-heading text-4xl font-bold text-gold-brushed">500+</div><p className="text-sm text-on-surface-variant mt-1">Families Served</p></div>
              <div><div className="font-heading text-4xl font-bold text-gold-brushed">100%</div><p className="text-sm text-on-surface-variant mt-1">Clear Titles</p></div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 lg:py-section-gap bg-navy-deep">
          <div className="max-w-[1280px] mx-auto px-gutter text-center">
            <h2 className="font-heading text-3xl text-white mb-4">Ready to Get Started?</h2>
            <p className="text-white/60 mb-8">Schedule a no-obligation consultation with our senior advisors.</p>
            <Link href="/contact" className="inline-flex px-8 py-3.5 gold-gradient text-white font-semibold rounded-lg text-sm">Schedule a Consultation</Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
