"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="relative h-[60vh] min-h-[450px] flex items-center justify-center">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1600&q=80')" }} />
            <div className="absolute inset-0 bg-navy-deep/70" />
          </div>
          <div className="relative z-10 text-center max-w-3xl mx-auto px-gutter">
            <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Get in Touch</span>
            <h1 className="font-heading text-[clamp(2rem,5vw,4rem)] font-normal text-white mt-3 mb-4">Let&apos;s Talk Property</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Whether you&apos;re looking to buy, invest, or simply explore options — our team is here to help.</p>
          </div>
        </section>

        <section className="py-12 lg:py-section-gap">
          <div className="max-w-[1280px] mx-auto px-gutter">
            <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-8">
              <Link href="/" className="hover:text-gold-brushed transition-colors">Home</Link>
              <span>/</span>
              <span className="text-navy-deep font-medium">Contact</span>
            </nav>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <span className="text-gold-brushed font-body text-xs tracking-[0.3em] uppercase">Inquiry Form</span>
                <h2 className="font-heading text-3xl font-normal text-navy-deep mt-2 mb-6">Send Us a Message</h2>
                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                    <p className="text-green-700 font-semibold text-lg mb-2">Thank You!</p>
                    <p className="text-green-600 text-sm mb-4">We&apos;ve received your inquiry and will respond within 2 hours.</p>
                    <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-2.5 bg-[#25D366] text-white rounded-lg text-sm font-semibold">Chat on WhatsApp</a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input required placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3.5 border border-outline-variant/30 rounded-lg text-sm focus:outline-none focus:border-navy-deep min-h-[48px]" />
                      <input required placeholder="Phone Number *" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3.5 border border-outline-variant/30 rounded-lg text-sm focus:outline-none focus:border-navy-deep min-h-[48px]" />
                    </div>
                    <input placeholder="Email (optional)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3.5 border border-outline-variant/30 rounded-lg text-sm focus:outline-none focus:border-navy-deep min-h-[48px]" />
                    <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className="w-full px-4 py-3.5 border border-outline-variant/30 rounded-lg text-sm focus:outline-none focus:border-navy-deep bg-white min-h-[48px]">
                      <option value="">I&apos;m interested in...</option>
                      <option value="Buying a Villa">Buying a Villa</option>
                      <option value="Investing in Plots">Investing in Plots</option>
                      <option value="NRI Services">NRI Services</option>
                      <option value="Selling Property">Selling Property</option>
                      <option value="Consultation">General Consultation</option>
                    </select>
                    <textarea required placeholder="Your Message *" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3.5 border border-outline-variant/30 rounded-lg text-sm focus:outline-none focus:border-navy-deep resize-none min-h-[100px]" />
                    <button type="submit" className="w-full py-4 gold-gradient text-white font-semibold rounded-lg text-sm hover:opacity-90 transition-all min-h-[48px]">Send Message</button>
                  </form>
                )}
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <div className="bg-surface-container-low rounded-xl p-8">
                  <div className="w-12 h-0.5 bg-gold-brushed mb-4" />
                  <h3 className="font-heading font-semibold text-xl text-navy-deep mb-6">Advisory Desk</h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <span className="text-gold-brushed text-lg mt-0.5">📍</span>
                      <div><p className="font-medium text-navy-deep text-sm">Office Address</p><p className="text-sm text-on-surface-variant">10, Thillai Nagar Main Road, Trichy — 620018, Tamil Nadu</p></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-gold-brushed text-lg mt-0.5">📞</span>
                      <div><p className="font-medium text-navy-deep text-sm">Phone</p><a href="tel:+919876543210" className="text-sm text-gold-brushed hover:underline">+91 98765 43210</a></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-gold-brushed text-lg mt-0.5">💬</span>
                      <div><p className="font-medium text-navy-deep text-sm">WhatsApp</p><a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-sm text-gold-brushed hover:underline">+91 98765 43210</a></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-gold-brushed text-lg mt-0.5">✉️</span>
                      <div><p className="font-medium text-navy-deep text-sm">Email</p><a href="mailto:hello@skpprimerealty.com" className="text-sm text-gold-brushed hover:underline">hello@skpprimerealty.com</a></div>
                    </div>
                  </div>
                </div>

                <div className="bg-navy-deep text-white rounded-xl p-8">
                  <h3 className="font-heading font-semibold text-lg mb-4">Office Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Monday — Saturday</span><span className="text-gold-brushed">9 AM — 7 PM</span></div>
                    <div className="flex justify-between"><span>Sunday</span><span className="text-gold-brushed">10 AM — 2 PM</span></div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-white/50 text-xs">We typically respond within 2 hours during business hours.</p>
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden h-56 shadow-sm">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.123456789!2d78.681!3d10.815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ4JzU0LjAiTiA3OMKwNDAnNTEuNiJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="SKP Office" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NRI CTA */}
        <section className="py-12 lg:py-section-gap bg-navy-deep">
          <div className="max-w-[1280px] mx-auto px-gutter text-center">
            <div className="max-w-lg mx-auto p-8 rounded-xl border border-gold-brushed/30 bg-navy-deep/50" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(212,175,55,0.08) 0%, transparent 50%)" }}>
              <h2 className="font-heading text-3xl text-white mb-4">Global Indian?</h2>
              <p className="text-white/60 text-sm mb-6">Our dedicated NRI desk offers remote viewing, digital documentation, and end-to-end support across all time zones.</p>
              <a href="/nri" className="px-6 py-3 gold-gradient text-white font-semibold rounded-lg text-sm">Explore NRI Services</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
