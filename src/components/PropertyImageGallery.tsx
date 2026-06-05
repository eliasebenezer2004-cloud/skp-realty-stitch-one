"use client";
import { useState } from "react";
import Link from "next/link";

interface Props {
  images: string[];
  title: string;
  badge?: string;
}

export default function PropertyImageGallery({ images, title, badge }: Props) {
  const [selectedImg, setSelectedImg] = useState(0);
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] bg-surface-container-low overflow-hidden">
      <img src={images[selectedImg]} alt={title} className="w-full h-full object-cover img-cover" />
      <div className="absolute inset-0 bg-gradient-to-tr from-navy-deep/90 via-navy-deep/20 to-transparent pointer-events-none" />
      {images.length > 1 && (
        <div className="absolute bottom-8 right-8 flex gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImg(i)}
              className={`w-24 h-16 rounded-lg border-2 overflow-hidden cursor-pointer shadow-2xl transition-all ${selectedImg === i ? "border-gold-brushed" : "border-white/20 opacity-60 hover:opacity-100"}`}
            >
              <img src={img} alt="" className="w-full h-full object-cover img-cover" />
            </button>
          ))}
        </div>
      )}
      {badge && <div className="absolute top-6 right-6 px-5 py-2 bg-navy-deep text-gold-brushed text-xs font-bold uppercase tracking-widest rounded-sm">{badge}</div>}
      <div className="absolute top-6 left-6">
        <Link href="/properties" className="glass-panel text-navy-deep px-4 py-2 rounded text-sm font-label-sm uppercase tracking-wider hover:bg-white transition-all">← Back</Link>
      </div>
    </section>
  );
}
