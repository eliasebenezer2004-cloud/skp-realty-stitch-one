import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import PropertyImageGallery from "@/components/PropertyImageGallery";
import EnquiryForm from "@/components/EnquiryForm";
import { properties } from "@/data/properties";

export default async function PropertyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);
  const related = properties.filter((p) => p.location === property?.location && p.slug !== slug).slice(0, 2);

  if (!property) {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="font-heading text-8xl text-gold-brushed/20 mb-4">404</div>
            <h2 className="font-heading text-3xl text-primary mb-2">Property Not Found</h2>
            <p className="text-on-surface-variant mb-6">The property you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link href="/properties" className="text-gold-brushed font-label-sm uppercase tracking-wider hover:underline">← Back to Properties</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PropertyImageGallery images={property.images} title={property.title} badge={property.badge} />

        <div className="max-w-[1280px] mx-auto px-gutter z-20 mt-8">
          <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
            <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-gold-brushed transition-colors">Properties</Link>
            <span>/</span>
            <span className="text-navy-deep font-medium truncate">{property.title}</span>
          </nav>
        </div>

        <div className="max-w-[1280px] mx-auto px-gutter z-20 mt-12">
          <div className="bg-white p-8 md:p-10 shadow-2xl border-t-4 border-gold-brushed flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm">
            <div>
              <h2 className="font-heading text-2xl text-primary mb-2">Exclusive Consultation</h2>
              <p className="text-slate-muted">Speak with our dedicated property advisors.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <a href={`https://wa.me/919876543210?text=Hi%2C%20I%27m%20interested%20in%20${property.title}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-navy-deep text-white px-8 py-4 font-label-sm uppercase tracking-widest hover:bg-opacity-90 transition-all border border-navy-deep text-center text-sm">
                Schedule Site Visit
              </a>
              <a href="/contact" className="text-gold-brushed font-label-sm uppercase tracking-wider hover:text-navy-deep transition-colors text-sm">Request Callback</a>
            </div>
          </div>
        </div>

        <section className="max-w-[1280px] mx-auto px-margin-mobile md:px-gutter py-24 md:py-32 bg-white">
          <div className="flex flex-col space-y-16">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-gold-brushed font-label-sm text-[10px] uppercase tracking-[0.3em] mb-4 block">A Rare Acquisition</span>
              <h1 className="font-heading text-[clamp(2rem,4vw,3rem)] text-primary mb-6 tracking-wide">{property.title}</h1>
              <p className="text-slate-muted italic text-lg leading-relaxed">{property.tagline}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-outline-variant/30 py-12">
              <div className="flex flex-col items-center text-center space-y-2">
                <span className="text-3xl text-gold-brushed font-light">🏠</span>
                <span className="text-[11px] text-slate-muted uppercase tracking-[0.15em] font-bold">Portfolio</span>
                <span className="font-heading text-primary text-xl">{property.type}</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <span className="text-3xl text-gold-brushed font-light">📐</span>
                <span className="text-[11px] text-slate-muted uppercase tracking-[0.15em] font-bold">Expansiveness</span>
                <span className="font-heading text-primary text-xl">{property.area.replace("sq.ft", "")} <span className="text-sm font-body text-slate-muted">Sq.Ft</span></span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <span className="text-3xl text-gold-brushed font-light">🛏️</span>
                <span className="text-[11px] text-slate-muted uppercase tracking-[0.15em] font-bold">Sanctuaries</span>
                <span className="font-heading text-primary text-xl">{property.beds || "—"} {property.beds ? "Suites" : "N/A"}</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <span className="text-3xl text-gold-brushed font-light">🔑</span>
                <span className="text-[11px] text-slate-muted uppercase tracking-[0.15em] font-bold">Status</span>
                <span className="font-heading text-gold-brushed text-xl">{property.status === "Ready to Occupy" ? "Immediate Possession" : property.status}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1280px] mx-auto px-margin-mobile md:px-gutter pb-section-gap grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="md:pr-8">
            <span className="text-gold-brushed font-label-sm uppercase tracking-[0.2em] mb-4 block">Architectural Legacy</span>
            <h2 className="font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] text-primary mb-8 tracking-wide">A Symphony of Space</h2>
            <p className="text-slate-muted leading-loose editorial-drop-cap text-lg">{property.description}</p>
            <div className="mt-6 space-y-3">
              {property.highlights.slice(0, 4).map((h) => (
                <div key={h} className="flex items-center gap-3 text-sm text-slate-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-brushed" />
                  {h}
                </div>
              ))}
            </div>
          </div>
          <div className="relative group cursor-pointer">
            <div className="absolute -inset-4 border border-gold-brushed/30 -z-10 transition-all duration-700 group-hover:scale-105" />
            <div className="overflow-hidden shadow-2xl h-[500px]">
              <img src={property.images[1] || property.images[0]} alt={property.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low py-section-gap border-y border-outline-variant/30">
          <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-gutter">
            <div className="text-center mb-16">
              <span className="text-gold-brushed font-label-sm uppercase tracking-[0.2em] mb-4 block">Curated Gallery of Luxuries</span>
              <h2 className="font-heading text-3xl lg:text-4xl text-primary">Uncompromising Lifestyle</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                { title: "Wellness", items: property.amenities.slice(0, 3), icons: ["🏊", "💪", "🧖"] },
                { title: "Security", items: property.amenities.slice(3, 6).length >= 3 ? property.amenities.slice(3, 6) : ["24/7 Concierge Security", "Biometric Access", "CCTV Surveillance"], icons: ["🛡️", "🔐", "📹"] },
                { title: "Social", items: property.amenities.slice(6, 9).length >= 3 ? property.amenities.slice(6, 9) : ["Club Lounge", "Landscaped Gardens", "Community Hall"], icons: ["🍷", "☕", "🌳"] },
              ].map((cat) => (
                <div key={cat.title} className="space-y-8">
                  <h3 className="font-heading text-2xl text-primary border-b border-gold-brushed/30 pb-4">{cat.title}</h3>
                  <ul className="space-y-6 text-slate-muted text-lg">
                    {cat.items.map((item: string, i: number) => (
                      <li key={item} className="flex items-center gap-4">
                        <span className="text-gold-brushed text-xl">{cat.icons[i] || "✦"}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-[1280px] mx-auto px-margin-mobile md:px-gutter py-section-gap">
          <div className="text-center mb-12">
            <span className="text-gold-brushed font-label-sm uppercase tracking-[0.2em] mb-4 block">Spatial Design</span>
            <h2 className="font-heading text-3xl lg:text-4xl text-primary">Architectural Blueprints</h2>
          </div>
          <div className="bg-surface-container-low p-8 md:p-16 rounded-sm flex items-center justify-center min-h-[400px]">
            <div className="text-center text-slate-muted">
              <span className="text-6xl mb-4 text-gold-brushed/50 block">🏛️</span>
              <p className="text-lg font-body-md">Interactive Blueprint Visualization</p>
              <p className="text-sm text-on-surface-variant mt-2">Detailed floor plans available during consultation</p>
            </div>
          </div>
        </section>

        <section className="bg-navy-deep text-white py-section-gap">
          <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <span className="text-gold-brushed font-label-sm uppercase tracking-[0.2em] mb-4 block">Neighborhood Intelligence</span>
              <h2 className="font-heading text-3xl mb-8">Strategic Positioning</h2>
              <div className="space-y-6">
                {property.nearby.map((n) => {
                  const [place, time] = n.split(" — ");
                  return (
                    <div key={n} className="flex justify-between items-center border-b border-white/10 pb-4">
                      <span className="text-lg">{place}</span>
                      <span className="text-gold-brushed font-label-sm uppercase tracking-wider text-sm">{time}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <span className="text-gold-brushed font-label-sm uppercase tracking-[0.2em] mb-4 block">Investment Prospectus</span>
              <h2 className="font-heading text-3xl mb-8">Enduring Value</h2>
              <div className="space-y-6 text-outline-variant/90 text-lg leading-relaxed">
                <p>Located in {property.location}, one of Trichy&apos;s most prestigious growth corridors, this property offers a historically proven appreciation trajectory. The area benefits from strategic infrastructure development and strong demand fundamentals.</p>
                <div className="mt-8 p-6 border border-gold-brushed/30 bg-white/5 flex items-start gap-4">
                  <span className="text-gold-brushed text-3xl">✓</span>
                  <div>
                    <h4 className="font-heading text-xl text-white mb-2">Verified Legal Status</h4>
                    <p className="text-sm">RERA Approved. Clear Title Verification completed by tier-1 legal counsel. Absolute transparency in documentation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="max-w-[1280px] mx-auto px-margin-mobile md:px-gutter py-section-gap">
            <div className="mb-16 border-l-4 border-gold-brushed pl-6">
              <span className="text-slate-muted font-label-sm uppercase tracking-[0.2em] mb-2 block">Bespoke Collection</span>
              <h2 className="font-heading text-3xl lg:text-4xl text-primary">Further Explorations</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
              {related[0] && (
                <Link href={`/properties/${related[0].slug}`} className="md:col-span-7 group cursor-pointer">
                  <div className="overflow-hidden shadow-xl mb-6 h-[350px]">
                    <img src={related[0].images[0]} alt={related[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="font-heading text-2xl text-primary mb-2">{related[0].title}</h3>
                  <p className="text-slate-muted font-label-sm uppercase tracking-widest">{related[0].location} · {related[0].price}</p>
                </Link>
              )}
              {related[1] && (
                <Link href={`/properties/${related[1].slug}`} className="md:col-span-5 group cursor-pointer mt-12 md:mt-24">
                  <div className="overflow-hidden shadow-xl mb-6 h-[250px]">
                    <img src={related[1].images[0]} alt={related[1].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="font-heading text-2xl text-primary mb-2">{related[1].title}</h3>
                  <p className="text-slate-muted font-label-sm uppercase tracking-widest">{related[1].location} · {related[1].price}</p>
                </Link>
              )}
            </div>
          </section>
        )}

        <section className="relative bg-navy-deep text-white py-32 px-gutter text-center overflow-hidden">
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] mb-8 text-white tracking-wide">Begin Your Legacy</h2>
            <p className="text-lg text-outline-variant/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Schedule a private viewing of {property.title}. An uncompromising lifestyle awaits the discerning few.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a href="/contact" className="bg-gold-brushed text-navy-deep px-12 py-5 font-label-sm text-sm uppercase tracking-[0.2em] hover:bg-white transition-all duration-500 shadow-2xl">
                Request Private Viewing
              </a>
              <a href={`https://wa.me/919876543210?text=Hi%2C%20I%27m%20interested%20in%20${property.title}`} target="_blank" rel="noopener noreferrer" className="px-12 py-5 border border-white/30 text-white font-label-sm text-sm uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="max-w-[1280px] mx-auto px-gutter py-section-gap">
          <div className="bg-white p-8 md:p-10 shadow-xl border-t-4 border-gold-brushed max-w-lg mx-auto">
            <h3 className="font-heading text-2xl text-primary mb-4">Request a Private Viewing</h3>
            <p className="text-slate-muted text-sm mb-6">Speak with our dedicated property advisors about {property.title}.</p>
            <EnquiryForm title={property.title} />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
