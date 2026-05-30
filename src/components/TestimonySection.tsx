import React, { useState } from 'react';
import { Star, MessageSquare, Plus, CheckCircle, Sparkles, ChevronLeft, ChevronRight, X, Quote } from 'lucide-react';
import { Testimony } from '../types';
import { motion } from 'motion/react';

interface TestimonySectionProps {
  testimonies: Testimony[];
  onAddTestimony: (newTestimony: Testimony) => void;
}

export default function TestimonySection({ testimonies, onAddTestimony }: TestimonySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [clientTitle, setClientTitle] = useState('');
  const [rating, setRating] = useState(5);
  const [serviceType, setServiceType] = useState('Photoshoot Design');
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Service branches for feedback selection
  const serviceCategories = [
    'Photoshoot Design',
    'Website Development',
    'eBooks & Guides'
  ];

  // Filter out non-approved testimonials (default ones are approved)
  const approvedTestimonies = testimonies.filter(t => t.approved);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? approvedTestimonies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === approvedTestimonies.length - 1 ? 0 : prev + 1));
  };

  // Safe cyclic access to show circular items
  const getVisibleTestimonies = () => {
    if (approvedTestimonies.length === 0) return [];
    if (approvedTestimonies.length === 1) return [approvedTestimonies[0]];
    if (approvedTestimonies.length === 2) {
      return [
        approvedTestimonies[activeIndex],
        approvedTestimonies[(activeIndex + 1) % approvedTestimonies.length]
      ];
    }
    
    // Default show 3 items on desktop starting from activeIndex
    return [
      approvedTestimonies[activeIndex],
      approvedTestimonies[(activeIndex + 1) % approvedTestimonies.length],
      approvedTestimonies[(activeIndex + 2) % approvedTestimonies.length],
    ];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !feedback.trim()) {
      setErrorMsg('Please enter both your name and your review feedback.');
      return;
    }

    // Assign a highly appropriate high-quality modern face photo to keep design premium
    const randomFaces = [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250&h=250',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250&h=250',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250&h=250',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250&h=250',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250&h=250'
    ];
    const chosenFace = randomFaces[Math.floor(Math.random() * randomFaces.length)];

    const newTesti: Testimony = {
      id: 'testi-' + Math.floor(100000 + Math.random() * 900000),
      fullName: fullName.trim(),
      clientTitle: clientTitle.trim() || 'Verified Client',
      rating,
      serviceType,
      feedback: feedback.trim(),
      timestamp: new Date().toISOString(),
      approved: true, // Auto-approve for realistic client presentation
      avatarUrl: chosenFace
    };

    onAddTestimony(newTesti);
    setSuccess(true);
    
    // Clear form
    setFullName('');
    setClientTitle('');
    setRating(5);
    setServiceType('Photoshoot Design');
    setFeedback('');

    setTimeout(() => {
      setSuccess(false);
      setFormOpen(false);
      // Automatically focus on the newly added review
      setActiveIndex(0);
    }, 2000);
  };

  const visibleItems = getVisibleTestimonies();

  return (
    <section id="testimonies" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#09080e] overflow-hidden border-t border-neutral-900">
      
      {/* Absolute Ambient Cosmological Glow Elements */}
      <div className="absolute -left-24 top-1/4 w-[450px] h-[450px] bg-purple-700/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -right-24 bottom-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute left-1/3 top-1/2 w-[300px] h-[300px] bg-pink-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Outer Header Row with triggering options */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider text-purple-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            REAL TIME CLIENT RESPONSES
          </div>

          <button
            id="btn-trigger-add-testimony-main"
            onClick={() => setFormOpen(!formOpen)}
            className="inline-flex items-center gap-1.5 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 hover:text-white font-bold py-1.5 px-4 rounded-xl text-xs transition-all duration-300"
          >
            {formOpen ? 'Close Form' : '+ Add Testimonial'}
          </button>
        </div>

        {/* Collapsible glass review submission box */}
        {formOpen && (
          <div className="mb-12 max-w-xl mx-auto border border-white/10 backdrop-blur-xl bg-white/[0.03] rounded-3xl p-6 sm:p-8 relative overflow-hidden transition-all duration-300 shadow-2xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500" />
            
            {success ? (
              <div id="testimony-submit-success-box" className="text-center py-10 space-y-4">
                <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2 animate-pulse">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-sans font-black text-lg text-white">Review Added Successfully!</h4>
                <p className="text-xs text-neutral-400">Your gorgeous photo has been generated, and your feedback is now live on our slider.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left" id="new-testi-form">
                <div className="flex items-center justify-between">
                  <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white flex items-center gap-2">
                    Publish Your Feedback
                  </h4>
                  <button type="button" onClick={() => setFormOpen(false)} className="text-neutral-500 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-950/40 border border-red-900/30 rounded-xl text-red-300 text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-neutral-300" htmlFor="testi-full-name-field">
                      Your Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="testi-full-name-field"
                      type="text"
                      required
                      placeholder="e.g. Diane Moore"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>

                  {/* Title / Profession */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-neutral-300" htmlFor="testi-title-field">
                      Your Position / Title
                    </label>
                    <input
                      id="testi-title-field"
                      type="text"
                      placeholder="e.g. Project Manager"
                      value={clientTitle}
                      onChange={(e) => setClientTitle(e.target.value)}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Ordered */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-neutral-300" htmlFor="testi-svc-field">
                      Service Received <span className="text-red-400">*</span>
                    </label>
                    <select
                      id="testi-svc-field"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                    >
                      {serviceCategories.map((cat) => (
                        <option key={cat} value={cat} className="bg-neutral-900 text-white">{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Stars input */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-neutral-300">
                      Rating
                    </label>
                    <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 px-4 py-2 rounded-xl h-[38px]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          className="focus:outline-none transition-transform active:scale-90"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              star <= rating
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-neutral-700'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-[10px] font-mono text-neutral-400 ml-auto">({rating}/5)</span>
                    </div>
                  </div>
                </div>

                {/* Feedback description */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-neutral-300" htmlFor="testi-msg-field">
                    Your Review Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="testi-msg-field"
                    required
                    rows={3}
                    placeholder="Describe your design and visual service experience..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>

                <button
                  id="btn-save-review"
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <span>Publish My Testimony</span>
                  <CheckCircle className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        )}

        {/* Outer Glassmorphic Billboard Container with Diagonal lines layer */}
        <div className="relative border border-white/10 backdrop-blur-md bg-white/[0.02] rounded-[2.5rem] px-6 py-14 sm:p-12 overflow-hidden shadow-2xl flex flex-col items-center">
          
          {/* Diagonal Striped Background overlay */}
          <div 
            className="absolute inset-0 opacity-25 pointer-events-none select-none" 
            style={{ 
              backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 10px)' 
            }} 
          />

          <div className="relative z-10 text-center w-full max-w-4xl">
            {/* Display Header */}
            <h3 className="font-sans font-black tracking-[0.25em] text-white text-3xl sm:text-4xl text-center uppercase">
              TESTIMONIALS
            </h3>
            <p className="font-sans text-neutral-300 font-normal text-sm sm:text-base text-center mt-2.5 mb-12">
              What our customers are saying
            </p>

            {/* Carousel Core view */}
            {approvedTestimonies.length === 0 ? (
              <div className="py-12 text-center text-neutral-500">
                No active testimonials found. Be the first to publish!
              </div>
            ) : (
              <div>
                {/* Visual grid deck */}
                <div id="visual-sliding-deck" className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  
                  {/* On smaller screens we display only 1, on medium 2, on large 3. To maintain simplicity, we handle it beautifully using tailwind's hidden/block breakpoints! */}
                  {visibleItems.map((item, index) => {
                    const isSecond = index === 1;
                    const isThird = index === 2;

                    return (
                      <motion.div
                        key={`${item.id}-${index}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -8, borderColor: "rgba(168, 85, 247, 0.45)" }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className={`bg-[#2c2b36]/30 backdrop-blur-sm border border-white/5 rounded-[2rem] p-8 flex flex-col items-center justify-start transition-colors duration-500 relative group cursor-pointer ${
                          isSecond ? 'hidden md:flex' : ''
                        } ${
                          isThird ? 'hidden lg:flex' : ''
                        }`}
                      >
                        {/* Elegant custom quote decoration inside each card */}
                        <Quote className="absolute right-6 top-6 w-7 h-7 text-white/[0.02] group-hover:text-white/[0.05] transition-colors" />

                        {/* Top-aligned avatar circle */}
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-5">
                          {item.avatarUrl ? (
                            <img
                              src={item.avatarUrl}
                              alt={item.fullName}
                              referrerPolicy="no-referrer"
                              className="w-full h-full rounded-full object-cover object-center border-2 border-white/10 shadow-xl transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full rounded-full bg-gradient-to-tr from-purple-600/30 to-indigo-600/30 border border-white/10 flex items-center justify-center text-lg font-bold text-white uppercase select-none shadow-xl">
                              {item.fullName.charAt(0)}
                            </div>
                          )}
                          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-md">
                            ★
                          </div>
                        </div>

                        {/* Identity & Metadata */}
                        <h4 className="font-sans font-extrabold text-base text-white tracking-tight">
                          {item.fullName}
                        </h4>
                        
                        <span className="text-xs font-normal text-neutral-400 mt-1 block">
                          {item.clientTitle || 'Verified Client'}
                        </span>
                        
                        {/* Service received tag */}
                        <span className="text-[9px] uppercase font-mono tracking-wider text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full mt-2 inline-block">
                          {item.serviceType}
                        </span>

                        {/* Feedback description text */}
                        <p className="text-xs sm:text-xs leading-relaxed text-neutral-300 mt-5 font-sans font-light italic opacity-90 max-w-sm">
                          "{item.feedback}"
                        </p>

                        {/* Visual stars at bottom of card */}
                        <div className="flex items-center gap-0.5 mt-auto pt-5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < item.rating
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-neutral-800'
                              }`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Navigation Chevron arrow controls matching the screenshot perfectly */}
                <div className="flex items-center justify-center gap-6 mt-12 text-neutral-400">
                  {/* Left arrow */}
                  <button
                    id="carousel-btn-prev"
                    onClick={handlePrev}
                    className="p-2 hover:text-white transition-colors bg-white/5 hover:bg-white/10 rounded-full border border-white/5 active:scale-95"
                    aria-label="Previous testimonials page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {/* Active Dots indicator representing testimonies size */}
                  <div className="flex items-center gap-2">
                    {approvedTestimonies.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={() => setActiveIndex(dotIdx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          dotIdx === activeIndex
                            ? 'bg-purple-500 w-4'
                            : 'bg-neutral-700 hover:bg-neutral-600'
                        }`}
                        aria-label={`Go to slide ${dotIdx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Right arrow */}
                  <button
                    id="carousel-btn-next"
                    onClick={handleNext}
                    className="p-2 hover:text-white transition-colors bg-white/5 hover:bg-white/10 rounded-full border border-white/5 active:scale-95"
                    aria-label="Next testimonials page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
