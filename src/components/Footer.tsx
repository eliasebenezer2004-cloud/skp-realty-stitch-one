import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#001026] text-white/60 mt-auto">
      <div className="max-w-[1280px] mx-auto px-[var(--spacing-gutter)] py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div>
                <span className="font-heading text-xl font-bold text-white">SKP</span>
                <span className="text-gold-brushed font-heading text-xl font-bold ml-0.5">Prime</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">Trichy&apos;s premier real estate consultancy. Curated properties, NRI services, and investment advisory trusted by 500+ families.</p>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-heading text-white font-semibold text-sm tracking-widest uppercase mb-4">Navigate</h4>
            <div className="flex flex-col">
              <Link href="/" className="text-sm hover:text-gold-brushed transition-colors py-2 min-h-[44px] flex items-center">Home</Link>
              <Link href="/about" className="text-sm hover:text-gold-brushed transition-colors py-2 min-h-[44px] flex items-center">About</Link>
              <Link href="/properties" className="text-sm hover:text-gold-brushed transition-colors py-2 min-h-[44px] flex items-center">Properties</Link>
              <Link href="/services" className="text-sm hover:text-gold-brushed transition-colors py-2 min-h-[44px] flex items-center">Services</Link>
              <Link href="/nri" className="text-sm hover:text-gold-brushed transition-colors py-2 min-h-[44px] flex items-center">NRI Desk</Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading text-white font-semibold text-sm tracking-widest uppercase mb-4">Contact</h4>
            <div className="space-y-1 text-sm">
              <p className="py-2 min-h-[44px] flex items-center">10, Thillai Nagar Main Road</p>
              <p className="py-2 min-h-[44px] flex items-center">Trichy — 620018, Tamil Nadu</p>
              <a href="tel:+919876543210" className="block hover:text-gold-brushed py-2 min-h-[44px] flex items-center">+91 98765 43210</a>
              <a href="mailto:hello@skpprimerealty.com" className="block hover:text-gold-brushed py-2 min-h-[44px] flex items-center">hello@skpprimerealty.com</a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-heading text-white font-semibold text-sm tracking-widest uppercase mb-4">Legal</h4>
            <div className="flex flex-col text-sm">
              <Link href="/legal/privacy" className="hover:text-gold-brushed py-2 min-h-[44px] flex items-center">Privacy</Link>
              <Link href="/legal/terms" className="hover:text-gold-brushed py-2 min-h-[44px] flex items-center">Terms</Link>
              <Link href="/legal/disclaimer" className="hover:text-gold-brushed py-2 min-h-[44px] flex items-center">Disclaimer</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} SKP Prime Realty. All rights reserved.</p>
          <div className="flex gap-1">
            <span className="hover:text-gold-brushed transition-colors py-3 px-3 min-h-[44px] inline-flex items-center cursor-default opacity-50">Instagram</span>
            <span className="hover:text-gold-brushed transition-colors py-3 px-3 min-h-[44px] inline-flex items-center cursor-default opacity-50">Facebook</span>
            <span className="hover:text-gold-brushed transition-colors py-3 px-3 min-h-[44px] inline-flex items-center cursor-default opacity-50">YouTube</span>
            <a href="https://wa.me/919876543210" className="hover:text-gold-brushed transition-colors py-3 px-3 min-h-[44px] inline-flex items-center">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
