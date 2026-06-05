import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[800px] mx-auto px-gutter">
            <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-8">
              <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
              <span>/</span>
              <Link href="/legal/terms" className="hover:text-gold-brushed transition-colors">Legal</Link>
              <span>/</span>
              <span className="text-navy-deep font-medium">Terms of Service</span>
            </nav>
            <h1 className="font-heading text-3xl lg:text-4xl font-normal text-navy-deep mb-8">Terms of Service</h1>
            <div className="prose prose-slate max-w-none text-on-surface-variant leading-relaxed space-y-6">
              <p><strong>Last updated:</strong> May 31, 2026</p>
              <p>These Terms of Service (&quot;Terms&quot;) govern your use of the SKP Prime Realty website and services. By accessing or using our website, you agree to be bound by these Terms.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Services</h2>
              <p>SKP Prime Realty provides real estate consultancy services including property listing, buyer representation, investment advisory, and NRI services in the Trichy region of Tamil Nadu, India.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Property Information</h2>
              <p>While we strive to provide accurate information about properties listed on our website, we do not warrant the completeness, reliability, or accuracy of this information. All properties are subject to availability and prior sale. Dimensions, prices, and specifications are approximate and may change without notice.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">User Responsibilities</h2>
              <p>You agree to provide accurate and complete information when using our contact forms or communicating with our team. You are responsible for maintaining the confidentiality of any information you share with us.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Limitation of Liability</h2>
              <p>SKP Prime Realty shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Contact Us</h2>
              <p>If you have any questions about these Terms, please contact us at <a href="mailto:hello@skpprimerealty.com" className="text-gold-brushed hover:underline">hello@skpprimerealty.com</a> or call <a href="tel:+919876543210" className="text-gold-brushed hover:underline">+91 98765 43210</a>.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
