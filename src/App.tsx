import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle, 
  Globe, 
  MessageCircle, 
  PhoneCall, 
  FileCheck,
  Zap,
  Library,
  BookOpen,
  FolderLock,
  ChevronRight,
  Send,
  ExternalLink,
  Instagram,
  Facebook,
  Mail,
  ShieldAlert
} from 'lucide-react';
import Navbar from './components/Navbar';
import EbookShowcase from './components/EbookShowcase';
import OrderForm from './components/OrderForm';
import WebsiteRequestForm from './components/WebsiteRequestForm';
import AdminDashboard from './components/AdminDashboard';
import { Ebook, PhotoshootOrder, WebsiteRequest, Testimony } from './types';
import { INITIAL_EBOOKS, INITIAL_TESTIMONIES } from './data';
import TestimonySection from './components/TestimonySection';
import { motion } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [adminOpen, setAdminOpen] = useState(false);

  // Core States
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [orders, setOrders] = useState<PhotoshootOrder[]>([]);
  const [requests, setRequests] = useState<WebsiteRequest[]>([]);
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);

  // Contact form state (Simple quick consultation at footer)
  const [clientName, setClientName] = useState('');
  const [clientWhatsApp, setClientWhatsApp] = useState('');
  const [clientMsg, setClientMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Initialize data with localStorage persistence
  useEffect(() => {
    // 1. eBooks initialization
    const storedEbooks = localStorage.getItem('thomas_ebooks');
    let parsedEbooks = storedEbooks ? JSON.parse(storedEbooks) : null;
    const hasOldEbooks = parsedEbooks && (
      parsedEbooks.some((b: any) => b.selarLink && (b.selarLink.includes('landing-page-guide') || b.imageUrl.includes('unsplash') || (b.id === 'ebook-2' && !b.selarLink.includes('249j787x79')) || (b.id === 'ebook-1' && b.priceString !== '$10.00') || (b.id === 'ebook-2' && b.priceString !== '$7.90') || (b.id === 'ebook-3' && !b.imageUrl.includes('ebbb'))))
    );
    
    if (!parsedEbooks || hasOldEbooks) {
      localStorage.setItem('thomas_ebooks', JSON.stringify(INITIAL_EBOOKS));
      setEbooks(INITIAL_EBOOKS);
    } else {
      setEbooks(parsedEbooks);
    }

    // 2. Photoshoot orders initialization with a sample item for realistic display
    const storedOrders = localStorage.getItem('thomas_photoshoot_orders');
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      const sampleOrder: PhotoshootOrder = {
        id: "TCS-881234",
        fullName: "Sarah Lawson",
        whatsappNumber: "+233240112233",
        email: "sarah.l@gmail.com",
        serviceNeeded: "Birthday Design",
        designType: "Birthday Photoshoot",
        packageSelected: "Standard Design",
        priceAmount: "$10",
        dateNeeded: "2026-06-15",
        instructions: "Gold & black deluxe balloons theme, write 'Happy Golden Jubilee Sarah at 50!' in custom script lettering.",
        paymentMethod: "Mobile Money (MTN / Telecel)",
        agreementConfirmed: true,
        uploadedPhotosCount: 3,
        uploadedPhotoNames: ["sarah_closeup.jpg", "reference_gold_bg.png", "balloon_ideas.jpg"],
        timestamp: new Date().toISOString(),
        status: 'Confirmed'
      };
      const initialOrders = [sampleOrder];
      localStorage.setItem('thomas_photoshoot_orders', JSON.stringify(initialOrders));
      setOrders(initialOrders);
    }

    // 3. Website requests initialization with a sample item
    const storedRequests = localStorage.getItem('thomas_website_requests');
    if (storedRequests) {
      setRequests(JSON.parse(storedRequests));
    } else {
      const sampleRequest: WebsiteRequest = {
        id: "WEB-994521",
        fullName: "David Mensah",
        whatsappNumber: "+233550112244",
        email: "david@mensahphotography.com",
        businessName: "Mensah Photography Studio",
        websiteType: "Personal / Photography Portfolio",
        description: "Need a high-impact, fast-loading grid portfolio with an interactive client-booking calendar to showcase newborn portrait shoots and wedding coverage reels.",
        budget: "450",
        deadline: "2026-06-30",
        additionalInstructions: "I have purchased the custom domain mensahphotography.com and have brief copy written down.",
        timestamp: new Date().toISOString(),
        status: 'Reviewing'
      };
      const initialRequests = [sampleRequest];
      localStorage.setItem('thomas_website_requests', JSON.stringify(initialRequests));
      setRequests(initialRequests);
    }

    // 4. Testimonials initialization with localStorage persistence
    const storedTestimonies = localStorage.getItem('thomas_testimonies');
    let parsedTestimonies = storedTestimonies ? JSON.parse(storedTestimonies) : null;
    const hasOldTestimonies = parsedTestimonies && (
      parsedTestimonies.some((t: any) => t.fullName && (t.fullName === "Kwame Boateng" || t.fullName === "Abigail Osei" || t.avatarUrl.includes("unsplash")))
    );

    if (!parsedTestimonies || hasOldTestimonies) {
      localStorage.setItem('thomas_testimonies', JSON.stringify(INITIAL_TESTIMONIES));
      setTestimonies(INITIAL_TESTIMONIES);
    } else {
      setTestimonies(parsedTestimonies);
    }
  }, []);

  // Update navbar active link as onscroll changes
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'photoshoot-order', 'ebooks', 'website-service', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Core callback hooks
  const handleAddNewEbook = (newBook: Ebook) => {
    const updated = [newBook, ...ebooks];
    setEbooks(updated);
    localStorage.setItem('thomas_ebooks', JSON.stringify(updated));
  };

  const handleDeleteEbook = (id: string) => {
    const updated = ebooks.filter(book => book.id !== id);
    setEbooks(updated);
    localStorage.setItem('thomas_ebooks', JSON.stringify(updated));
  };

  const handleOrderSubmitted = (order: PhotoshootOrder) => {
    const updated = [order, ...orders];
    setOrders(updated);
    localStorage.setItem('thomas_photoshoot_orders', JSON.stringify(updated));
  };

  const handleWebsiteRequestSubmitted = (req: WebsiteRequest) => {
    const updated = [req, ...requests];
    setRequests(updated);
    localStorage.setItem('thomas_website_requests', JSON.stringify(updated));
  };

  const handleUpdateOrderStatus = (id: string, status: PhotoshootOrder['status']) => {
    const updated = orders.map(ord => ord.id === id ? { ...ord, status } : ord);
    setOrders(updated);
    localStorage.setItem('thomas_photoshoot_orders', JSON.stringify(updated));
  };

  const handleUpdateRequestStatus = (id: string, status: WebsiteRequest['status']) => {
    const updated = requests.map(req => req.id === id ? { ...req, status } : req);
    setRequests(updated);
    localStorage.setItem('thomas_website_requests', JSON.stringify(updated));
  };

  const handleClearOrders = () => {
    setOrders([]);
    localStorage.setItem('thomas_photoshoot_orders', JSON.stringify([]));
  };

  const handleClearRequests = () => {
    setRequests([]);
    localStorage.setItem('thomas_website_requests', JSON.stringify([]));
  };

  const handleAddTestimony = (newTesti: Testimony) => {
    const updated = [newTesti, ...testimonies];
    setTestimonies(updated);
    localStorage.setItem('thomas_testimonies', JSON.stringify(updated));
  };

  const handleDeleteTestimony = (id: string) => {
    const updated = testimonies.filter(item => item.id !== id);
    setTestimonies(updated);
    localStorage.setItem('thomas_testimonies', JSON.stringify(updated));
  };

  const handleQuickContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientWhatsApp) return;

    setContactSuccess(true);
    setTimeout(() => {
      const waText = `Hello Thomas Creative Studio! 👋✨
I would like to inquire about your digital services:

Name: ${clientName}
WhatsApp: ${clientWhatsApp}
Inquiry Details: "${clientMsg || 'No specific project brief details entered.'}"`;

      window.open(`https://wa.me/231772515050?text=${encodeURIComponent(waText)}`, '_blank');
      setClientName('');
      setClientWhatsApp('');
      setClientMsg('');
      setContactSuccess(false);
    }, 1000);
  };

  const scrollToAnchor = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="full-app-root" className="min-h-screen bg-neutral-900 text-neutral-100 selection:bg-amber-500 selection:text-neutral-900 font-sans antialiased">
      {/* Navbar Container */}
      <Navbar onOpenAdmin={() => setAdminOpen(true)} activeSection={activeSection} />

      {/* Hero Section Container */}
      <header
        id="home"
        className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950"
      >
        {/* Background abstract decoration blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] animate-pulse pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse duration-500 pointer-events-none" />
        
        <div id="hero-content-wrapper" className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          {/* Hero Left: Headlines & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8 text-left"
          >
            <h1 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-indigo-500">Creative Digital</span> Services for Everyone
            </h1>

            <p className="font-sans text-neutral-400 text-base sm:text-lg max-w-xl leading-relaxed">
              We create high-quality photoshoot designs, business websites, and digital products for modern creators, businesses, and individuals. 
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                id="btn-hero-order-photoshoot"
                onClick={() => scrollToAnchor('photoshoot-order')}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold py-3.5 px-6 rounded-2xl shadow-xl shadow-orange-950/20 transition-all duration-300 cursor-pointer"
              >
                <span>Order Photoshoot Design</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                id="btn-hero-explore-ebooks"
                onClick={() => scrollToAnchor('ebooks')}
                className="inline-flex items-center justify-center gap-2 bg-neutral-850 hover:bg-neutral-800 border border-neutral-750 text-white font-semibold py-3.5 px-6 rounded-2xl transition-colors cursor-pointer"
              >
                Explore eBooks
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                id="btn-hero-req-website"
                onClick={() => scrollToAnchor('website-service')}
                className="inline-flex items-center justify-center gap-2 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-neutral-300 font-semibold py-3.5 px-6 rounded-2xl transition-all cursor-pointer"
              >
                Request a Website
              </motion.button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-neutral-850/80 max-w-lg">
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
                <span className="block text-2xl font-black text-white font-mono">50</span>
                <span className="text-xs text-neutral-500 uppercase font-bold tracking-wider">Flyers Delivered</span>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}>
                <span className="block text-2xl font-black text-white font-mono">10</span>
                <span className="text-xs text-neutral-500 uppercase font-bold tracking-wider">Premium Sites Built</span>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
                <span className="block text-2xl font-black text-white font-mono">2.5/3</span>
                <span className="text-xs text-neutral-500 uppercase font-bold tracking-wider">Client Star Rating</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Hero Right: Premium Visual Stage */}
          <div className="lg:col-span-5 h-[420px] relative flex justify-center items-center">
            {/* Visual Glassmorphic Design Canvas Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -8, 0],
                rotate: [4, 5, 4]
              }}
              whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
              transition={{ 
                opacity: { duration: 0.8, delay: 0.3 },
                scale: { duration: 0.8, delay: 0.3 },
                y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
                rotate: { repeat: Infinity, duration: 5, ease: "easeInOut" }
              }}
              className="w-[300px] h-[350px] bg-neutral-850 rounded-2xl border border-neutral-800 shadow-2xl relative overflow-hidden flex flex-col justify-between p-6 pointer-events-auto cursor-pointer"
            >
              {/* Premium Background Image inside Design Brief */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 pointer-events-none"
                style={{ backgroundImage: "url('https://res.cloudinary.com/dihjecfe5/image/upload/v1780147404/wiah1_ggv5eo.jpg')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/60 to-neutral-900/40 pointer-events-none" />

              <div className="flex justify-between items-center text-neutral-200 relative z-10">
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-400 drop-shadow-md">FLYER DESIGN DESIGN BRIEF</span>
                <CheckCircle className="w-4 h-4 text-emerald-400 drop-shadow-md" />
              </div>
              
              <div className="space-y-3 my-auto relative z-10">
                <div className="h-6 w-24 bg-neutral-900/90 rounded border border-neutral-700/50 animate-pulse" />
                <div className="h-10 w-full bg-neutral-900/70 border border-neutral-700/30 rounded-xl" />
                <div className="flex gap-2">
                  <div className="h-4 w-12 bg-neutral-900/90 rounded" />
                  <div className="h-4 w-16 bg-amber-500/30 text-amber-300 border border-amber-500/45 px-2 rounded text-[8px] font-bold">ACTIVE DESIGN</div>
                </div>
              </div>

              <div className="p-3.5 bg-neutral-950/90 border border-neutral-800 rounded-xl relative z-10">
                <p className="text-[10px] text-neutral-300 leading-normal italic font-mono">
                  "Ensure rich gradients, vector borders, premium portrait masks, and bold display fonts."
                </p>
              </div>
            </motion.div>

            {/* Overlap website frame template widget */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: [0, 8, 0],
                rotate: [-8, -7, -8]
              }}
              whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
              transition={{ 
                opacity: { duration: 0.8, delay: 0.5 },
                scale: { duration: 0.8, delay: 0.5 },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                rotate: { repeat: Infinity, duration: 6, ease: "easeInOut" }
              }}
              className="w-[280px] h-[230px] bg-neutral-800 rounded-2xl border border-neutral-700 shadow-2xl absolute -bottom-4 right-2 p-5 flex flex-col justify-between pointer-events-auto cursor-pointer overflow-hidden relative"
            >
              {/* Premium Background Image for Mensah Portfolio */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 pointer-events-none"
                style={{ backgroundImage: "url('https://res.cloudinary.com/dihjecfe5/image/upload/v1780147404/wiah_ik9pa0.jpg')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/60 to-neutral-800/40 pointer-events-none" />

              <div className="flex items-center space-x-1.5 relative z-10">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>

              <div className="my-auto space-y-2 relative z-10">
                <span className="font-bold text-xs text-white block drop-shadow-md">Mensah Photography Portfolio</span>
                <span className="text-[10px] text-neutral-200 font-mono block drop-shadow-md">Fully responsive SPA setup with image lazy-loading, SEO, and contact automation.</span>
              </div>

              <div className="flex justify-between items-center bg-neutral-950/90 p-2.5 rounded-xl border border-neutral-800 relative z-10">
                <span className="font-mono text-[9px] text-emerald-400 font-bold">STATUS: LIVE</span>
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Services Highlight Section */}
      <section id="services" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#09080e] overflow-hidden border-t border-neutral-900">
        {/* Ambient Cosmological Glow Elements */}
        <div className="absolute -left-24 top-1/4 w-[400px] h-[400px] bg-purple-700/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -right-24 bottom-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Section heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400">studio expertise</span>
            <h2 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight uppercase">Our Specialty Services</h2>
            <p className="font-sans text-sm text-neutral-350 max-w-2xl mx-auto font-light">
              Thomas Creative Studio is structured around three primary service branches. Each division is optimized for premium, rapid design deployment.
            </p>
          </div>

          {/* Three specialty cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="services-cards-grid">
            
            {/* Service 1 Model */}
            <motion.div 
              id="service-card-1" 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -8, scale: 1.02, borderColor: "rgba(168, 85, 247, 0.4)" }}
              transition={{ duration: 0.6, delay: 0 }}
              className="border border-white/5 bg-[#2c2b36]/15 backdrop-blur-sm rounded-3xl p-8 flex flex-col justify-between transition-colors duration-300 relative shadow-xl"
            >
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-purple-500/10 via-purple-500/40 to-purple-500/10" />
              <div>
                <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400 font-bold mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-sans font-extrabold text-xl text-white tracking-tight mb-3 uppercase">Photoshoot Design</h3>
                <p className="font-sans text-xs text-neutral-300 font-light leading-relaxed mb-6">
                  Professional photoshoot and event flyer design services for birthdays, weddings, graduation, funerals, social media promotions, and corporate marketing campaigns.
                </p>

                <div className="space-y-3 mb-8">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-widest font-mono">Available Formats:</span>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-neutral-250 font-light">
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Birthday Design</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Wedding Design</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Graduation Design</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Baby Shower Design</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Funeral Design</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Flyer Design</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Social Media Poster</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Couple Photoshoot</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Fashion Photoshoot</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Outdoor Portrait</span>
                  </div>
                </div>
              </div>

              <button
                id="btn-service-scroll-photoshoot"
                onClick={() => scrollToAnchor('photoshoot-order')}
                className="w-full bg-purple-600/20 hover:bg-purple-600/35 border border-purple-500/30 text-purple-300 hover:text-white font-extrabold py-3.5 rounded-xl text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Order Photoshoot Design</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>

            {/* Service 2 Model */}
            <motion.div 
              id="service-card-2" 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -8, scale: 1.02, borderColor: "rgba(168, 85, 247, 0.4)" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="border border-white/5 bg-[#2c2b36]/15 backdrop-blur-sm rounded-3xl p-8 flex flex-col justify-between transition-colors duration-300 relative shadow-xl"
            >
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-indigo-500/10 via-indigo-500/40 to-indigo-500/10" />
              <div>
                <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400 font-bold mb-6">
                  <Library className="w-6 h-6" />
                </div>
                <h3 className="font-sans font-extrabold text-xl text-white tracking-tight mb-3 uppercase">eBooks & Digital Products</h3>
                <p className="font-sans text-xs text-neutral-300 font-light leading-relaxed mb-6">
                  Explore our premium digital products, templates, and educational eBooks. We teach modern creative workflow design, typography rules, layout theory, and freelancing scale systems.
                </p>

                <div className="p-4 bg-black/35 rounded-2xl border border-white/5 mb-8">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-widest mb-2 font-mono">Catalog Features:</span>
                  <ul className="space-y-1.5 text-xs text-neutral-250 font-light">
                    <li className="flex items-center gap-2"><span className="text-purple-400">•</span> High-quality instant digital delivery</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400">•</span> Verified merchant billing via Selar</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400">•</span> Free roadmap resources inside the books</li>
                    <li className="flex items-center gap-2"><span className="text-purple-400">•</span> Constant updates for lifetime owners</li>
                  </ul>
                </div>
              </div>

              <button
                id="btn-service-scroll-ebooks"
                onClick={() => scrollToAnchor('ebooks')}
                className="w-full bg-purple-600/20 hover:bg-purple-600/35 border border-purple-500/30 text-purple-300 hover:text-white font-extrabold py-3.5 rounded-xl text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Explore eBooks</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>

            {/* Service 3 Model */}
            <motion.div 
              id="service-card-3" 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -8, scale: 1.02, borderColor: "rgba(168, 85, 247, 0.4)" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border border-white/5 bg-[#2c2b36]/15 backdrop-blur-sm rounded-3xl p-8 flex flex-col justify-between transition-colors duration-300 relative shadow-xl"
            >
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-purple-550/10 via-purple-550/40 to-purple-550/10" />
              <div>
                <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400 font-bold mb-6">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="font-sans font-extrabold text-xl text-white tracking-tight mb-3 uppercase">Business Web Development</h3>
                <p className="font-sans text-xs text-neutral-300 font-light leading-relaxed mb-6">
                  We design professional, responsive, lighting-fast, and modern websites for businesses, startups, creators, medical providers, portrait photographers, and company portfolios.
                </p>

                <div className="space-y-2 mb-8">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-widest font-mono">Included Specifications:</span>
                  <div className="grid grid-cols-1 gap-1.5 text-xs text-neutral-250 font-light">
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> 100% Client Mobile Responsiveness</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Conversion-Focused Business Landing Pages</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Creative Photographer / Artist Portfolios</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Modern Corporate & Medical Brand Hubs</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Static Optimizations for Fast Loading</span>
                    <span className="flex items-center gap-1.5"><span className="text-purple-400 font-bold font-mono">✓</span> Native SEO-friendly Header Structure</span>
                  </div>
                </div>
              </div>

              <button
                id="btn-service-scroll-web"
                onClick={() => scrollToAnchor('website-service')}
                className="w-full bg-purple-600/20 hover:bg-purple-600/35 border border-purple-500/30 text-purple-300 hover:text-white font-extrabold py-3.5 rounded-xl text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Request a Website</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>

          </div>
        </div>
      </section>

      {/* eBooks Showcase Section */}
      <section id="ebooks" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#09080e] overflow-hidden border-t border-neutral-900">
        {/* Ambient Cosmological Glow Elements */}
        <div className="absolute -right-24 top-1/4 w-[400px] h-[400px] bg-purple-700/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -left-24 bottom-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-purple-400">knowledge and resources</span>
              <h3 className="font-sans font-black text-3xl text-white tracking-tight mt-1 uppercase">Explore our eBooks & Guides</h3>
              <p className="font-sans text-sm text-neutral-300 max-w-xl mx-auto mt-2 font-light">
                We synthesize our premium photography, digital design theory, and web coding secrets into downloadable manuals.
              </p>
            </div>
            
            <div className="flex justify-center pt-2">
              <button
                id="admin-catalog-add-hint"
                onClick={() => setAdminOpen(true)}
                className="text-xs font-bold text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-xl px-4.5 py-2.5 hover:bg-purple-500/20 transition-all flex items-center gap-1.5 shadow-lg tracking-wider uppercase font-mono"
              >
                <Zap className="w-3.5 h-3.5 text-purple-400" />
                <span>thomas: add multiple books inside portal →</span>
              </button>
            </div>
          </div>

          {/* Catalog grid component */}
          <EbookShowcase ebooks={ebooks} />
          
        </div>
      </section>

      {/* Testimony Session for Thomas Creative Studio */}
      <TestimonySection
        testimonies={testimonies}
        onAddTestimony={handleAddTestimony}
      />

      {/* Main Order Form Photoshoot Design Area */}
      <section id="photoshoot-order" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#09080e] overflow-hidden border-t border-neutral-900">
        {/* Ambient Cosmological Glow Elements */}
        <div className="absolute -left-20 top-1/4 w-[400px] h-[400px] bg-purple-700/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -right-20 bottom-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-left relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400 block font-mono">design placement desk</span>
            <h3 className="font-sans font-black text-3xl text-white tracking-tight uppercase">Order Your Photoshoot Design</h3>
            <p className="font-sans text-sm text-neutral-300 font-light">
              Fill in your information and select the design service you want. Work starts straight after payment receipt confirmation.
            </p>
          </div>

          <OrderForm onOrderSubmitted={handleOrderSubmitted} />

        </div>
      </section>

      {/* Website Consultation RFP Request Area */}
      <section id="website-service" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#09080e] overflow-hidden border-t border-neutral-900">
        {/* Ambient Cosmological Glow Elements */}
        <div className="absolute -right-20 top-1/4 w-[400px] h-[400px] bg-purple-700/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -left-20 bottom-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-left relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400 block font-mono">engineering and programming</span>
            <h3 className="font-sans font-black text-3xl text-white tracking-tight uppercase">Business Website Development</h3>
            <p className="font-sans text-sm text-neutral-300 font-light">
              We engineer beautiful, lighting-fast custom landing templates and corporate portals. Request a quote mockup.
            </p>
          </div>

          <WebsiteRequestForm onWebsiteRequestSubmitted={handleWebsiteRequestSubmitted} />

        </div>
      </section>

      {/* Footer Area with contact forms, brand details, social feeds */}
      <footer id="contact" className="bg-neutral-950 pt-20 pb-8 px-4 sm:px-6 lg:px-8 border-t border-neutral-850">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-850">
          
          {/* Footer Card 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <button
              onClick={() => scrollToAnchor('home')}
              className="flex items-center space-x-2 text-left focus:outline-none"
            >
              <div className="w-10 h-10 bg-gradient-to-tr from-amber-500 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-lg">
                T
              </div>
              <div>
                <span className="font-sans font-bold text-lg text-white tracking-widest block uppercase leading-none">
                  Thomas
                </span>
                <span className="font-mono text-[9px] text-amber-500 tracking-wider uppercase block">
                  Creative Studio
                </span>
              </div>
            </button>

            <p className="font-sans text-xs text-neutral-450 leading-relaxed max-w-sm">
              Thomas Creative Studio specializes in professional layout designs, responsive corporate websites, high-converting checkout briefs, birthday portrait assets, and educational booklets.
            </p>

            <div className="flex space-x-3.5">
              <a href="https://www.instagram.com/thomaswiah?igsh=MTRpcjl4eDAyZTdtZA==" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-neutral-850 hover:bg-amber-600 hover:text-white transition-colors flex items-center justify-center text-neutral-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/share/1BMYpounHH/" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-neutral-850 hover:bg-indigo-650 hover:text-white transition-colors flex items-center justify-center text-neutral-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="mailto:thomasdwiah95@gmail.com" className="w-8 h-8 rounded-full bg-neutral-850 hover:bg-neutral-800 transition-colors flex items-center justify-center text-neutral-400" title="Email Studio">
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <button
                id="portal-floating-trigger"
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center space-x-1.5 text-neutral-500 hover:text-amber-500 transition-colors text-[11px] font-mono"
              >
                <FolderLock className="w-3.5 h-3.5" />
                <span>Open Studio Admin Dashboard</span>
              </button>
            </div>
          </div>

          {/* Footer Card 2: Links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="block font-bold text-neutral-300 uppercase tracking-widest mb-4 text-[10px]">Navigate</span>
              <ul className="space-y-3 font-medium">
                <li><button onClick={() => scrollToAnchor('home')} className="text-neutral-450 hover:text-emerald-500">Home</button></li>
                <li><button onClick={() => scrollToAnchor('services')} className="text-neutral-450 hover:text-emerald-500">Services</button></li>
                <li><button onClick={() => scrollToAnchor('photoshoot-order')} className="text-neutral-450 hover:text-emerald-500">Photoshoot Design</button></li>
                <li><button onClick={() => scrollToAnchor('ebooks')} className="text-neutral-450 hover:text-emerald-500">eBooks Library</button></li>
              </ul>
            </div>

            <div>
              <span className="block font-bold text-neutral-300 uppercase tracking-widest mb-4 text-[10px]">Workspace</span>
              <ul className="space-y-3 font-medium">
                <li><button onClick={() => scrollToAnchor('website-service')} className="text-neutral-450 hover:text-emerald-500">Website Service</button></li>
                <li><button onClick={() => scrollToAnchor('contact')} className="text-neutral-450 hover:text-emerald-500">Quick Contact</button></li>
                <li><button onClick={() => setAdminOpen(true)} className="text-neutral-450 hover:text-emerald-500 font-bold text-amber-500">Studio Portal</button></li>
              </ul>
            </div>
          </div>

          {/* Footer Card 3: Quick Consult Widget */}
          <div className="lg:col-span-5 bg-black/35 border border-white/5 p-6 rounded-2xl shadow-xl relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
            <span className="block font-bold text-purple-400 uppercase tracking-widest mb-2 text-[10px] font-mono">Need custom artwork? Consult us today</span>
            <p className="text-[11px] text-neutral-400 mb-4 leading-normal font-light">
              Enter your WhatsApp number and ask a question. An advisor will initiate secure messaging.
            </p>

            <form onSubmit={handleQuickContactSubmit} className="space-y-3 text-xs" id="quick-consultation-form">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="px-3.5 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                />
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp Number"
                  value={clientWhatsApp}
                  onChange={(e) => setClientWhatsApp(e.target.value)}
                  className="px-3.5 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Briefly describe your design project or coding deadlines..."
                value={clientMsg}
                onChange={(e) => setClientMsg(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-sans"
              />
              <button
                type="submit"
                id="footer-consult-submit-btn"
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-550 hover:to-indigo-550 text-white font-extrabold py-3 rounded-xl text-[10px] uppercase tracking-wider shadow-lg transition-all"
              >
                {contactSuccess ? 'Routing Chat Link...' : 'Inquire via WhatsApp'}
              </button>
            </form>
          </div>

        </div>

        {/* copyright and legal */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-neutral-500 gap-4">
          <p>© 2026 Thomas Creative Studio. Crafted for modern businesses, creators, and individuals. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="https://selar.co" target="_blank" rel="noreferrer" className="hover:text-neutral-300">Selar Merchant Profile</a>
            <span>•</span>
            <button onClick={() => setAdminOpen(true)} className="hover:text-amber-500 font-semibold flex items-center gap-1">
              <FolderLock className="w-3 h-3 text-amber-500" />
              <span>Studio Manager Access</span>
            </button>
          </div>
        </div>
      </footer>

      {/* CLASS FLOATING WHATSAPP BUTTON (FAB) FOR IMMERSIVE LEAD CAPTURING */}
      <a
        id="floating-whatsapp-fixed-button"
        href="https://wa.me/231772515050?text=Hi%20Thomas%20Creative%2520Studio!%20I%20visited%2520your%20website%2520and%2520would%20like%20to%20discuss%20a%20new%20creative%20branding%20project."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-45 group flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
        title="Chat with us on WhatsApp"
      >
        {/* Dynamic micro-notification badge to command visibility */}
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-[10px] text-white font-mono font-bold rounded-full flex items-center justify-center border-2 border-white animate-bounce">
          1
        </span>
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-emerald-500 group-hover:scale-110 transition-transform duration-300" />
        
        {/* Expanding label on wide screens */}
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-sans font-bold text-xs whitespace-nowrap">
          Chat with us on WhatsApp
        </span>
      </a>

      {/* Hidden Studio Portal Modal */}
      {adminOpen && (
        <AdminDashboard
          onClose={() => setAdminOpen(false)}
          ebooks={ebooks}
          orders={orders}
          requests={requests}
          testimonies={testimonies}
          onAddEbook={handleAddNewEbook}
          onDeleteEbook={handleDeleteEbook}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onUpdateRequestStatus={handleUpdateRequestStatus}
          onClearOrders={handleClearOrders}
          onClearRequests={handleClearRequests}
          onDeleteTestimony={handleDeleteTestimony}
        />
      )}
    </div>
  );
}
