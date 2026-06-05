import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[800px] mx-auto px-gutter">
            <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-8">
              <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
              <span>/</span>
              <Link href="/legal/disclaimer" className="hover:text-gold-brushed transition-colors">Legal</Link>
              <span>/</span>
              <span className="text-navy-deep font-medium">Disclaimer</span>
            </nav>
            <h1 className="font-heading text-3xl lg:text-4xl font-normal text-navy-deep mb-8">Disclaimer</h1>
            <div className="prose prose-slate max-w-none text-on-surface-variant leading-relaxed space-y-6">
              <p><strong>Last updated:</strong> May 31, 2026</p>
              <p>The information provided on the SKP Prime Realty website is for general informational purposes only. All information on the site is provided in good faith; however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Professional Advice</h2>
              <p>The site cannot and does not contain professional real estate or legal advice. The real estate information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">External Links</h2>
              <p>The site may contain links to external websites that are not provided or maintained by or in any way affiliated with SKP Prime Realty. Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Fair Housing</h2>
              <p>SKP Prime Realty is committed to compliance with all fair housing laws. We do not discriminate against any person because of race, color, religion, sex, national origin, disability, familial status, or any other protected class.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Contact Us</h2>
              <p>If you have any questions about this Disclaimer, please contact us at <a href="mailto:hello@skpprimerealty.com" className="text-gold-brushed hover:underline">hello@skpprimerealty.com</a> or call <a href="tel:+919876543210" className="text-gold-brushed hover:underline">+91 98765 43210</a>.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
