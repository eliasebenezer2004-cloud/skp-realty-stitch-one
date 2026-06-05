"use client";
import { useState } from "react";

interface Props {
  title: string;
}

export default function EnquiryForm({ title }: Props) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-6">
        <p className="text-green-600 font-semibold mb-2">Thank you!</p>
        <p className="text-sm text-on-surface-variant">We&apos;ll contact you within 2 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input required placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 border border-outline-variant/30 rounded text-sm focus:outline-none focus:border-navy-deep font-body-md" />
      <input required placeholder="Phone Number *" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 border border-outline-variant/30 rounded text-sm focus:outline-none focus:border-navy-deep font-body-md" />
      <input placeholder="Email (optional)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 border border-outline-variant/30 rounded text-sm focus:outline-none focus:border-navy-deep font-body-md" />
      <textarea placeholder="Your message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 border border-outline-variant/30 rounded text-sm focus:outline-none focus:border-navy-deep resize-none font-body-md" />
      <button type="submit" className="w-full py-3.5 bg-navy-deep text-white font-label-sm uppercase tracking-widest rounded hover:bg-opacity-90 transition-all">Request Private Consultation</button>
    </form>
  );
}
