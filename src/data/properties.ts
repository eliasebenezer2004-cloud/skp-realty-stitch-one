export interface Property {
  slug: string;
  title: string;
  tagline: string;
  type: "Villa" | "Plot" | "Apartment" | "Estate";
  status: "Ready to Occupy" | "Under Construction" | "Investment Grade";
  price: string;
  area: string;
  beds?: number;
  location: string;
  locality: string;
  description: string;
  highlights: string[];
  amenities: string[];
  nearby: string[];
  images: string[];
  badge?: string;
  featured?: boolean;
}

export const properties: Property[] = [
  {
    slug: "imperial-residences",
    title: "The Imperial Residences",
    tagline: "A landmark of legacy living in the heart of Trichy",
    type: "Villa",
    status: "Ready to Occupy",
    price: "₹ 3.8 Cr",
    area: "4,200 sq.ft",
    beds: 5,
    location: "Navalpattu",
    locality: "Trichy",
    description: "Set on a sprawling estate, The Imperial Residences redefines luxury living with five ensuite bedrooms, a private infinity pool, and panoramic views of the Trichy skyline. Every finish — from the Italian marble flooring to the teakwood joinery — speaks of uncompromising craftsmanship.",
    highlights: ["Private infinity pool", "Italian marble flooring", "Smart home automation", "Rooftop terrace", "5 dedicated parking bays"],
    amenities: ["Swimming Pool", "Landscaped Garden", "24/7 Security", "Power Backup", "Clubhouse", "Gymnasium"],
    nearby: ["Trichy International Airport — 8 min", "Railway Junction — 12 min", "Mahatma Gandhi Memorial Hospital — 5 min"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    badge: "Flagship Development",
    featured: true
  },
  {
    slug: "amaravathi-enclave",
    title: "Amaravathi Enclave",
    tagline: "Exclusive gated community for the discerning family",
    type: "Villa",
    status: "Ready to Occupy",
    price: "₹ 2.4 Cr",
    area: "3,100 sq.ft",
    beds: 4,
    location: "Panjapur",
    locality: "Trichy",
    description: "A boutique gated enclave of 12 villas, Amaravathi Enclave offers privacy and community in equal measure. Each villa features a private courtyard, modern modular kitchen, and a landscaped front garden — designed for the Trichy family that values space and serenity.",
    highlights: ["Private courtyard", "Modular kitchen", "Landscaped garden", "Gated community", "CCTV surveillance"],
    amenities: ["Children's Play Area", "Walking Track", "Community Hall", "Security Cabin", "Rainwater Harvesting", "Solar Lighting"],
    nearby: ["BHEL Township — 6 min", "Prasad Multi-speciality Hospital — 4 min", "Kajamalai — 10 min"],
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true
  },
  {
    slug: "prime-heights",
    title: "Prime Heights",
    tagline: "Contemporary apartments in the heart of Trichy",
    type: "Apartment",
    status: "Under Construction",
    price: "₹ 1.2 Cr",
    area: "1,850 sq.ft",
    beds: 3,
    location: "Thillai Nagar",
    locality: "Trichy",
    description: "A sleek 14-storey tower in the city's most coveted address. Prime Heights offers 3 & 4 BHK apartments with panoramic city views, a fully equipped clubhouse, and retail conveniences on the ground floor. Possession by Q4 2026.",
    highlights: ["Panoramic city views", "Rooftop infinity pool", "EV charging stations", "Concierge service", "Retail plaza"],
    amenities: ["Rooftop Pool", "Fitness Center", "Club Lounge", "Children's Playroom", "Indoor Games", "Yoga Deck"],
    nearby: ["Trichy City Centre — 3 min", "RSR Hospital — 2 min", "Bishop Heber School — 5 min"],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
    ],
    badge: "Premium Living"
  },
  {
    slug: "golden-meadows",
    title: "Golden Meadows",
    tagline: "Serene villa plots nestled in nature's lap",
    type: "Plot",
    status: "Investment Grade",
    price: "₹ 85 L",
    area: "2,400 sq.ft",
    location: "Pudukottai Road",
    locality: "Trichy",
    description: "A plotted development spread across 12 acres of gently sloping land, Golden Meadows offers 100+ meticulously planned villa plots. With verified clear titles, underground utilities, and a gated entry, this is a rare investment opportunity in a fast-appreciating corridor.",
    highlights: ["Clear titles verified", "Underground utilities", "Gated entry", "Perimeter road", "Open spaces"],
    amenities: ["Park", "Wide Roads", "Drainage System", "Street Lighting", "Water Supply", "Security"],
    nearby: ["Trichy Airport — 15 min", "Pudukottai Highway — 2 min", "Kings Engineering College — 8 min"],
    images: [
      "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true
  },
  {
    slug: "palm-grove-estate",
    title: "Palm Grove Estate",
    tagline: "A luxury farmstead for the discerning investor",
    type: "Estate",
    status: "Investment Grade",
    price: "₹ 1.6 Cr",
    area: "12,000 sq.ft",
    location: "Srirangam",
    locality: "Trichy",
    description: "An expansive estate on the banks of the Kaveri, Palm Grove Estate offers a rare blend of agricultural heritage and modern luxury. Featuring a restored colonial bungalow, mature coconut grove, and a private riverfront, this is Trichy's most exclusive address.",
    highlights: ["Riverfront access", "Colonial bungalow", "Coconut grove", "Borewell", "Secluded location"],
    amenities: ["Private Well", "Organic Garden", "Car Port", "Security Cabin", "Solar Power", "Rainwater Harvesting"],
    nearby: ["Sri Ranganathaswamy Temple — 8 min", "Trichy Junction — 20 min", "Kaveri Bridge — 5 min"],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80"
    ],
    badge: "Exclusive Estate"
  },
  {
    slug: "villa-royale",
    title: "Villa Royale",
    tagline: "French-inspired elegance on the Trichy outskirts",
    type: "Villa",
    status: "Ready to Occupy",
    price: "₹ 4.2 Cr",
    area: "5,500 sq.ft",
    beds: 6,
    location: "Navalpattu",
    locality: "Trichy",
    description: "Inspired by the chateaux of Provence, Villa Royale brings European elegance to the Trichy landscape. Soaring ceilings, arched windows, a private wine cellar, and a sprawling terrace garden make this the crown jewel of our portfolio.",
    highlights: ["Wine cellar", "Arched windows", "Terrace garden", "Imported fittings", "Staff quarters"],
    amenities: ["Wine Cellar", "Terrace Garden", "Home Theatre", "Swimming Pool", "Jacuzzi", "Servants Room"],
    nearby: ["Trichy Airport — 10 min", "Kailash Hospital — 7 min", "Prasad Junction — 5 min"],
    images: [
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
    ],
    badge: "Premium Living"
  },
  {
    slug: "kaveri-view-apartments",
    title: "Kaveri View Apartments",
    tagline: "River-facing luxury in the historic Srirangam",
    type: "Apartment",
    status: "Under Construction",
    price: "₹ 1.5 Cr",
    area: "2,100 sq.ft",
    beds: 3,
    location: "Srirangam",
    locality: "Trichy",
    description: "Offering uninterrupted views of the Kaveri river, these under-construction apartments combine contemporary design with traditional Vaastu compliance. Each unit features a spacious balcony overlooking the river, premium vitrified flooring, and modular kitchen.",
    highlights: ["River-facing balcony", "Vaastu compliant", "Premium vitrified floors", "Modular kitchen", "Vaastu compliant design"],
    amenities: ["River View Deck", "Community Hall", "Kids Play Area", "Gym", "Security", "Power Backup"],
    nearby: ["Srirangam Temple — 5 min", "Railway Station — 10 min", "Kaveri Hospital — 3 min"],
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "sangam-royal-plots",
    title: "Sangam Royal Plots",
    tagline: "Prime residential plots in Trichy's growth corridor",
    type: "Plot",
    status: "Investment Grade",
    price: "₹ 45 L",
    area: "1,200 sq.ft",
    location: "Thuvakudi",
    locality: "Trichy",
    description: "Located in the fast-developing Thuvakudi corridor near the NIT campus, Sangam Royal Plots offers affordable entry into Trichy's real estate market. With bank loans available and clear titles, this is ideal for first-time investors.",
    highlights: ["Near NIT Trichy", "Bank loans available", "Corner plots available", "BT roads", "Underground drainage"],
    amenities: ["Wide Roads", "Street Lights", "Park", "Water Connection", "Drainage", "Boundary Wall"],
    nearby: ["NIT Trichy — 5 min", "Thuvakudi Bus Stand — 3 min", "Mookambika Hospital — 6 min"],
    images: [
      "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "the-regent",
    title: "The Regent",
    tagline: "A boutique villa collection for the elite",
    type: "Villa",
    status: "Ready to Occupy",
    price: "₹ 3.2 Cr",
    area: "3,800 sq.ft",
    beds: 4,
    location: "Navalpattu",
    locality: "Trichy",
    description: "A collection of 8 ultra-luxury villas, The Regent offers unmatched privacy with individual swimming pools, private elevators, and rooftop entertainment decks. Each villa is a masterpiece of modern architecture, set within a secure gated enclave.",
    highlights: ["Private pool", "Private elevator", "Rooftop deck", "Home automation", "IGBC certified"],
    amenities: ["Private Pool", "Private Elevator", "Rooftop Deck", "Smart Home", "24/7 Concierge", "Multi-level Parking"],
    nearby: ["Trichy International Airport — 12 min", "RSR Hospital — 8 min", "Kajamalai — 6 min"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    badge: "Flagship Development"
  },
  {
    slug: "greenwood-enclave",
    title: "Greenwood Enclave",
    tagline: "Affordable luxury in a serene setting",
    type: "Apartment",
    status: "Under Construction",
    price: "₹ 95 L",
    area: "1,550 sq.ft",
    beds: 3,
    location: "Kajamalai",
    locality: "Trichy",
    description: "Greenwood Enclave redefines affordable luxury with spacious 3 BHK apartments surrounded by lush greenery. Located in the peaceful Kajamalai neighbourhood, this project offers modern amenities at a competitive price point.",
    highlights: ["Surrounded by greenery", "Spacious bedrooms", "Premium fixtures", "Open terrace", "Vaastu compliant"],
    amenities: ["Landscaped Garden", "Jogging Track", "Children's Play Area", "Community Hall", "Power Backup", "Car Parking"],
    nearby: ["Kajamalai Bus Stop — 2 min", "Government Hospital — 5 min", "Srirangam Temple — 12 min"],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "shelford-villas",
    title: "Shelford Villas",
    tagline: "British colonial charm meets modern luxury",
    type: "Villa",
    status: "Ready to Occupy",
    price: "₹ 2.8 Cr",
    area: "3,400 sq.ft",
    beds: 4,
    location: "Cantonment",
    locality: "Trichy",
    description: "Inspired by the bungalows of the colonial era, Shelford Villas combine red-tiled roofs, verandahs, and high ceilings with contemporary amenities. Set in the historic Cantonment area, these homes exude timeless character.",
    highlights: ["Colonial architecture", "High ceilings", "Verandah", "Red-tiled roof", "Heritage location"],
    amenities: ["Garden", "Parking", "Security", "Rainwater Harvesting", "Solar Water Heater", "Clubhouse"],
    nearby: ["Cantonment Railway Station — 3 min", "RSR Hospital — 5 min", "Trichy Central — 8 min"],
    images: [
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

export const locations = [
  { name: "Navalpattu", description: "The airport corridor — Trichy's fastest-growing premium address.", growth: "+18% YoY", avgPrice: "₹ 2,800/sq.ft" },
  { name: "Panjapur", description: "Affordable plots with excellent highway connectivity and gated communities.", growth: "+14% YoY", avgPrice: "₹ 1,600/sq.ft" },
  { name: "Thillai Nagar", description: "The city's established upscale neighbourhood with all conveniences.", growth: "+10% YoY", avgPrice: "₹ 4,200/sq.ft" },
  { name: "Srirangam", description: "Heritage zone with riverfront potential and steady appreciation.", growth: "+12% YoY", avgPrice: "₹ 2,400/sq.ft" },
  { name: "Thuvakudi", description: "Education hub near NIT Trichy, attracting rental and first-time investors.", growth: "+15% YoY", avgPrice: "₹ 1,200/sq.ft" },
  { name: "Kajamalai", description: "Peaceful residential neighbourhood with family-friendly amenities.", growth: "+11% YoY", avgPrice: "₹ 1,800/sq.ft" },
];

export const testimonials = [
  { name: "Ravi Shankar", title: "NRI Investor, Singapore", text: "SKP made the entire process seamless. As an NRI, I was worried about buying property from abroad, but their team handled everything — from documentation to registration. Truly world-class service." },
  { name: "Meena Krishnan", title: "Homeowner, Navalpattu", text: "We found our dream home through SKP. Their attention to detail and deep knowledge of Trichy's neighbourhoods made all the difference. Highly recommended." },
  { name: "Arun Prakash", title: "Investor, Chennai", text: "I've invested in three plots through SKP Prime Realty. Their title verification process is thorough, and they only recommend properties with clear legal standing. Trustworthy partners." }
];
