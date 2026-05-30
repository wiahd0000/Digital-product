import { Ebook, Testimony } from './types';

export const INITIAL_EBOOKS: Ebook[] = [
  {
    id: "ebook-1",
    title: "Visual Identity Blueprint",
    description: "Learn the core alignment, layout, and lighting secrets that premium studios use to design high-impact flyers and social graphics.",
    priceString: "$10.00",
    selarLink: "https://wa.me/231772515050?text=Hello%20Thomas!%20I%20am%20interested%20in%20purchasing%20your%20%22Visual%20Identity%20Blueprint%22%20eBook%20for%20$10.",
    imageUrl: "https://res.cloudinary.com/dihjecfe5/image/upload/v1780150562/wiah2_qo84jv.jpg",
    category: "Design",
    author: "Thomas A Dwiah",
    rating: 4.9,
    readsCount: 342
  },
  {
    id: "ebook-2",
    title: "The First Step To Web Development",
    description: "A beginner's practical guide to learning HTML & CSS from scratch. Perfect for starting your web development journey with hands-on exercises.",
    priceString: "$7.90",
    selarLink: "https://selar.com/249j787x79",
    imageUrl: "https://res.cloudinary.com/dihjecfe5/image/upload/v1780150564/book_cover-2_zdkuun.png",
    category: "Web Development",
    author: "Akin Lufadeju",
    rating: 4.8,
    readsCount: 284
  },
  {
    id: "ebook-3",
    title: "Social Media Flyer Mastery",
    description: "Learn the secrets of typography pairings, hierarchy, and contrast to design magnificent event posters and cover art.",
    priceString: "$15.00",
    selarLink: "https://selar.co/flyer-mastery",
    imageUrl: "https://res.cloudinary.com/dihjecfe5/image/upload/v1780153795/ebbb_yj7bkg.png",
    category: "Graphic Design",
    author: "Thomas A Dwiah",
    rating: 5.0,
    readsCount: 412
  }
];

export const PHOTOSHOOT_SERVICES = [
  "Photoshoot Design",
  "Birthday Design",
  "Wedding Design",
  "Graduation Design",
  "Baby Shower Design",
  "Funeral Design",
  "Flyer Design",
  "Social Media Poster Design",
  "Other"
];

export const PHOTOSHOOT_CATEGORIES = [
  "Wedding Photoshoot",
  "Birthday Photoshoot",
  "Graduation Photoshoot",
  "Couple Photoshoot",
  "Outdoor Portrait",
  "Baby Dedication",
  "Maternity Shoot",
  "Fashion Shoot",
  "Event Coverage"
];

export const PACKAGES = [
  { id: "basic", name: "Basic Design", price: 4, description: "Standard flyer, ready in 48 hours. Includes 1 round of revision." },
  { id: "standard", name: "Standard Design", price: 5, description: "Corporate or high-resolution social poster, ready in 24 hours. Formats: PNG & PDF." },
  { id: "premium", name: "Premium Design", price: 8, description: "Bespoke print-ready catalog or double-sided flyer, source file included, priority support." },
  { id: "luxury", name: "Luxury Design", price: 10, description: "VIP full branding suite: event flyer, digital cover, and outdoor banner layout with VIP support." }
];

export const ALTERNATIVE_PRICING = [
  { id: "birthday", name: "Birthday Design Special", price: 8 },
  { id: "wedding", name: "Wedding Design Special", price: 20 },
  { id: "graduation", name: "Graduation Design Special", price: 10 },
  { id: "funeral", name: "Funeral Design Special", price: 7 }
];

export const PAYMENT_METHODS = [
  { id: "momo", name: "Mobile Money (MTN / Telecel)" },
  { id: "orange", name: "Orange Money" },
  { id: "bank", name: "Bank Transfer" },
  { id: "cash", name: "Cash (HQ Pickup)" }
];

export const INITIAL_TESTIMONIES: Testimony[] = [
  {
    id: "testi-1",
    fullName: "Isaac Blend",
    rating: 5,
    serviceType: "Photoshoot Design",
    feedback: "Thomas designed my 30th birthday flyer and it was an absolute masterpiece! The balloon contrast and glowing typography made it look so premium. Received the PNG in under 24 hours.",
    timestamp: "2026-05-10T14:32:00.000Z",
    approved: true,
    clientTitle: "Creative Lead",
    avatarUrl: "https://res.cloudinary.com/dew5uptfr/image/upload/v1771071779/ceoreal_mjxffh.jpg"
  },
  {
    id: "testi-2",
    fullName: "Mr. Lufadeju",
    rating: 5,
    serviceType: "eBooks & Guides",
    feedback: "The 'Visual Identity Blueprint' eBook completely changed how I think about layout design and color alignment. It is structured so clearly with professional guidelines. An absolute bargain!",
    timestamp: "2026-05-18T09:15:00.000Z",
    approved: true,
    clientTitle: "Marketing Manager",
    avatarUrl: "https://res.cloudinary.com/dysfuy1yx/image/upload/v1770375433/roc5zglz1776gfadpcuz.jpg"
  },
  {
    id: "testi-3",
    fullName: "Mr. Timonth Sackor",
    rating: 5,
    serviceType: "Website Development",
    feedback: "We requested a business portfolio for our medical brand with a WhatsApp inquiry trigger. Thomas developed a lighting-fast layout that looks clean on all mobile devices. Smooth communication and zero hassle!",
    timestamp: "2026-05-24T18:40:00.000Z",
    approved: true,
    clientTitle: "CEO, MedApp",
    avatarUrl: "https://res.cloudinary.com/dysfuy1yx/image/upload/v1767499147/ces-one_gg7ndq.jpg"
  },
  {
    id: "testi-4",
    fullName: "Gertrude Mensah",
    rating: 5,
    serviceType: "Photoshoot Design",
    feedback: "Exceptional speed and attention to detail. I wanted a specific gold-glitter theme for my graduation shoot flyer and Thomas got it perfect on the first draft. Will definitely order again!",
    timestamp: "2026-05-28T11:20:00.000Z",
    approved: true,
    clientTitle: "Events Planner",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250&h=250"
  }
];
