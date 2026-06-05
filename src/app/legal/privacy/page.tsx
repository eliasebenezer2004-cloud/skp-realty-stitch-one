import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[800px] mx-auto px-gutter">
            <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-8">
              <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
              <span>/</span>
              <Link href="/legal/privacy" className="hover:text-gold-brushed transition-colors">Legal</Link>
              <span>/</span>
              <span className="text-navy-deep font-medium">Privacy Policy</span>
            </nav>
            <h1 className="font-heading text-3xl lg:text-4xl font-normal text-navy-deep mb-8">Privacy Policy</h1>
            <div className="prose prose-slate max-w-none text-on-surface-variant leading-relaxed space-y-6">
              <p><strong>Last updated:</strong> May 31, 2026</p>
              <p>SKP Prime Realty (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the skp-realty-stitch-one.vercel.app website. This page informs you of our policies regarding the collection, use, and disclosure of personal information when you use our service.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Information Collection and Use</h2>
              <p>We collect information you provide directly to us, such as when you fill out a contact form, request information, or communicate with us. This may include your name, email address, phone number, and property preferences.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Use of Information</h2>
              <p>We use the information we collect to respond to your inquiries, provide property-related services, send you updates about properties that may interest you, and improve our website and services.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Data Security</h2>
              <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>
              <h2 className="font-heading text-xl text-navy-deep mt-8 mb-4">Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:hello@skpprimerealty.com" className="text-gold-brushed hover:underline">hello@skpprimerealty.com</a> or call <a href="tel:+919876543210" className="text-gold-brushed hover:underline">+91 98765 43210</a>.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
