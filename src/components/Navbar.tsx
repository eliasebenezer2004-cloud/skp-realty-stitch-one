"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/nri", label: "NRI Desk" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-surface/90 backdrop-blur-md shadow-sm" : "bg-white/80 backdrop-blur-sm"}`}>
      <div className="max-w-[1280px] mx-auto px-[var(--spacing-gutter)]">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center gap-1">
              <span className="font-heading text-xl font-bold text-navy-deep">SKP</span>
              <span className="text-gold-brushed font-heading text-xl font-bold">Prime</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`font-body text-sm font-medium transition-colors tracking-wide uppercase ${isActive(l.href) ? "text-gold-brushed" : "text-navy-deep/80 hover:text-gold-brushed"}`}>
                {l.label}
              </Link>
            ))}
            <a href="tel:+919876543210" className="px-4 py-2 text-navy-deep border border-navy-deep/20 text-sm font-semibold rounded-lg hover:bg-navy-deep/5 transition-all tracking-wide hidden xl:inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              +91 98765 43210
            </a>
            <Link href="/contact" className="px-5 py-2.5 bg-navy-deep text-white text-sm font-semibold rounded-lg hover:bg-navy-deep/90 transition-all tracking-wide">
              Schedule Visit
            </Link>
          </nav>

          <div className="flex items-center gap-1 lg:hidden">
            <a href="tel:+919876543210" className="w-11 h-11 flex items-center justify-center text-navy-deep" aria-label="Call us">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="w-11 h-11 flex items-center justify-center text-navy-deep" aria-label="Toggle menu" aria-expanded={mobileOpen}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <>
            <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
            <nav className="lg:hidden pb-4 border-t border-gray-100 pt-4 relative z-50 bg-surface">
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className={`font-body text-sm font-medium py-3 px-4 rounded-lg min-h-[44px] flex items-center transition-colors ${isActive(l.href) ? "text-gold-brushed bg-gold-brushed/5" : "text-navy-deep/80 hover:text-gold-brushed hover:bg-gray-50"}`}>
                  {l.label}
                </Link>
              ))}
              <a href="tel:+919876543210" className="flex items-center gap-2 font-body text-sm font-medium text-navy-deep/80 py-3 px-4 min-h-[44px]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +91 98765 43210
              </a>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="px-5 py-3 bg-navy-deep text-white text-sm font-semibold rounded-lg text-center mt-2 min-h-[44px] flex items-center justify-center">
                Schedule Visit
              </Link>
            </div>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
