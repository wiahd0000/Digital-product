import React, { useState } from 'react';
import { 
  Globe, 
  Send, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  ArrowRight,
  ClipboardList
} from 'lucide-react';
import { WebsiteRequest } from '../types';

interface WebsiteRequestFormProps {
  onWebsiteRequestSubmitted: (req: WebsiteRequest) => void;
}

export default function WebsiteRequestForm({ onWebsiteRequestSubmitted }: WebsiteRequestFormProps) {
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [websiteType, setWebsiteType] = useState('Business Landing Page');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successReq, setSuccessReq] = useState<WebsiteRequest | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const websiteTypes = [
    'Business Landing Page',
    'Personal / Photography Portfolio',
    'Corporate Multi-page Website',
    'E-commerce Digital Store',
    'Hospital / Medical Brand Blog',
    'Creator Brand Landing Page',
    'SaaS Web Application',
    'Custom Agency Website',
    'Other Service Page'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName || !whatsappNumber || !email || !businessName || !description || !deadline) {
      setErrorMsg('Please fill in all required fields marked with an asterisk (*).');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const reqId = 'WEB-' + Math.floor(100000 + Math.random() * 900000);
      const newReq: WebsiteRequest = {
        id: reqId,
        fullName,
        whatsappNumber,
        email,
        businessName,
        websiteType,
        description,
        budget: budget || undefined,
        deadline,
        additionalInstructions: additionalInstructions || undefined,
        timestamp: new Date().toISOString(),
        status: 'Pending'
      };

      onWebsiteRequestSubmitted(newReq);
      setSuccessReq(newReq);
      setIsSubmitting(false);

      const section = document.getElementById('website-service');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1200);
  };

  const handleReset = () => {
    setFullName('');
    setWhatsappNumber('');
    setEmail('');
    setBusinessName('');
    setWebsiteType('Business Landing Page');
    setDescription('');
    setBudget('');
    setDeadline('');
    setAdditionalInstructions('');
    setSuccessReq(null);
  };

  const getWhatsAppMessageLink = () => {
    if (!successReq) return '';
    const text = `Hi Thomas Creative Studio! 🌐🚀
I just submitted a Business Website Request on your portal!

━━━━━━━━━━━━━━━━━━━━━
📋 *REQUEST PROFILE:*
*ID*: ${successReq.id}
*Client*: ${successReq.fullName}
*WhatsApp*: ${successReq.whatsappNumber}
*Business*: ${successReq.businessName}
*Site Type*: ${successReq.websiteType}
*Budget*: ${successReq.budget || 'Open / Consult'}
*Deadline*: ${successReq.deadline}
━━━━━━━━━━━━━━━━━━━━━
*Brief Description*:
"${successReq.description}"

*Extra Instructions*:
"${successReq.additionalInstructions || 'None'}"

Please review and let me know about feasibility and invoice estimation! Thank you.`;

    return `https://wa.me/231772515050?text=${encodeURIComponent(text)}`;
  };

  if (successReq) {
    return (
      <div id="website-success-card" className="bg-[#2c2b36]/30 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 sm:p-10 text-center max-w-lg mx-auto shadow-2xl relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-t-[2rem]" />
        
        <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-400 animate-pulse">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h3 className="font-sans font-extrabold text-2xl text-white tracking-tight uppercase">
          Proposal Received!
        </h3>
        <p className="font-sans text-sm text-neutral-300 mt-2 mb-6 font-light">
          Thank you, <span className="font-semibold text-white">{successReq.fullName}</span>! Your proposal ID is <span className="font-mono text-purple-400 font-semibold">{successReq.id}</span>. We will analyze your specifications and message you with next steps.
        </p>

        <div className="bg-black/35 rounded-2xl p-5 mb-6 text-left border border-white/5 space-y-2.5 font-sans">
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium">Business / Concept</span>
            <span className="text-white font-semibold">{successReq.businessName}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium font-mono">Build Type</span>
            <span className="text-white font-semibold">{successReq.websiteType}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium">Estimated Budget</span>
            <span className="text-purple-400 font-semibold font-mono">{successReq.budget ? `$${successReq.budget}` : 'To Be Invoiced'}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium">Launch Target</span>
            <span className="text-white font-semibold font-mono">{successReq.deadline}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <a
            id="btn-whatsapp-web-continue"
            href={getWhatsAppMessageLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all text-xs uppercase tracking-wider"
          >
            <span>Discuss Wireframes on WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-purple-400" />
          </a>
          <button
            id="btn-web-request-reset"
            onClick={handleReset}
            className="text-neutral-400 hover:text-white text-xs font-semibold py-2 transition-colors font-mono"
          >
            Submit Another Website Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#2c2b36]/15 backdrop-blur-sm border border-white/5 rounded-[2rem] p-6 sm:p-10 transition-all shadow-xl max-w-4xl mx-auto text-left relative overflow-hidden">
      <div className="mb-8 flex items-center space-x-3.5">
        <div className="w-12 h-12 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-2xl flex items-center justify-center">
          <Globe className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-sans font-black text-lg text-white uppercase tracking-tight">Request Website Brief</h4>
          <p className="font-sans text-xs text-neutral-300 font-light mt-0.5">Fill in your specifications and receive a free mockup estimate.</p>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-950/40 border border-red-900/30 rounded-xl text-red-300 text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" id="website-request-form">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-300" htmlFor="web-full-name">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              id="web-full-name"
              type="text"
              required
              placeholder="e.g. Thomas Dwiah"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* WhatsApp */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-300" htmlFor="web-whatsapp">
              WhatsApp Number <span className="text-red-400">*</span>
            </label>
            <input
              id="web-whatsapp"
              type="tel"
              required
              placeholder="e.g. +231 77 251 5050"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-300" htmlFor="web-email">
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              id="web-email"
              type="email"
              required
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* Business Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-300" htmlFor="web-business-name">
              Business Name <span className="text-red-400">*</span>
            </label>
            <input
              id="web-business-name"
              type="text"
              required
              placeholder="e.g. Thomas Creative Studio"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>
        </div>

        {/* Website Type */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-neutral-300" htmlFor="web-site-type">
            Type of Website Needed <span className="text-red-400">*</span>
          </label>
          <select
            id="web-site-type"
            value={websiteType}
            onChange={(e) => setWebsiteType(e.target.value)}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
          >
            {websiteTypes.map((t) => (
              <option key={t} value={t} className="bg-neutral-900 text-white">{t}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-neutral-300" htmlFor="web-desc">
            Website Description <span className="text-red-400">*</span>
          </label>
          <textarea
            id="web-desc"
            required
            rows={3}
            placeholder="Describe what your brand/business does and what specific pages and functionality (e.g. appointments calendar, blog section, payment portals) you need."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Budget */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1" htmlFor="web-budget">
              <DollarSign className="w-3.5 h-3.5 text-purple-400" />
              Budget <span className="text-neutral-500 font-normal font-mono">(Optional)</span>
            </label>
            <input
              id="web-budget"
              type="text"
              placeholder="e.g. $500, Custom, etc."
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>

          {/* Deadline */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1" htmlFor="web-deadline">
              <Calendar className="w-3.5 h-3.5 text-purple-400" />
              Deadline <span className="text-red-400">*</span>
            </label>
            <input
              id="web-deadline"
              type="date"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Additional Instructions */}
        <div className="space-y-1.5 pb-3">
          <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1" htmlFor="web-additional-inst">
            <ClipboardList className="w-3.5 h-3.5 text-purple-400" />
            Additional Instructions <span className="text-neutral-500 font-normal font-mono">(Optional)</span>
          </label>
          <textarea
            id="web-additional-inst"
            rows={2}
            placeholder="Specify preferred design styles, aesthetic layout reference sites, logo parameters, domain hosting questions, etc."
            value={additionalInstructions}
            onChange={(e) => setAdditionalInstructions(e.target.value)}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
        </div>

        <button
          id="web-req-submit-btn"
          type="submit"
          disabled={isSubmitting}
          className="w-full shadow-lg inline-flex items-center justify-center gap-2 py-3 px-6 text-xs text-white font-bold tracking-wider uppercase rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 transition-colors"
        >
          {isSubmitting ? (
            'Preparing Website Proposal Spec...'
          ) : (
            <>
              <span>Request Website Design</span>
              <Send className="w-3.5 h-3.5 ml-1 text-purple-200" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
