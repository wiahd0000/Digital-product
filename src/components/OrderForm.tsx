import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Trash2, 
  CheckCircle, 
  DollarSign, 
  Calendar, 
  FileText, 
  MessageSquare, 
  CheckSquare, 
  ArrowRight, 
  Image as ImageIcon 
} from 'lucide-react';
import { PhotoshootOrder } from '../types';
import { PHOTOSHOOT_SERVICES, PHOTOSHOOT_CATEGORIES, PACKAGES, ALTERNATIVE_PRICING, PAYMENT_METHODS } from '../data';

interface OrderFormProps {
  onOrderSubmitted: (order: PhotoshootOrder) => void;
}

export default function OrderForm({ onOrderSubmitted }: OrderFormProps) {
  // Form values
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(PHOTOSHOOT_SERVICES[0]);
  const [designType, setDesignType] = useState(PHOTOSHOOT_CATEGORIES[0]);
  const [packageType, setPackageType] = useState<'standard' | 'alternative'>('standard');
  const [selectedPackageId, setSelectedPackageId] = useState('basic');
  const [dateNeeded, setDateNeeded] = useState('');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [agreement, setAgreement] = useState(false);
  
  // Drag and drop photo files
  const [photos, setPhotos] = useState<{ name: string; size: string; preview: string }[]>([]);
  const [paymentScreenshot, setPaymentScreenshot] = useState<{ name: string; preview: string } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  
  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successOrder, setSuccessOrder] = useState<PhotoshootOrder | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const photoInputRef = useRef<HTMLInputElement>(null);
  const screenshotInputRef = useRef<HTMLInputElement>(null);

  // Helper to compute selected price
  const getSelectedPrice = () => {
    if (packageType === 'standard') {
      const pkg = PACKAGES.find(p => p.id === selectedPackageId);
      return pkg ? `$${pkg.price}` : '$0';
    } else {
      const alt = ALTERNATIVE_PRICING.find(a => a.id === selectedPackageId);
      return alt ? `$${alt.price}` : '$0';
    }
  };

  const getSelectedPackageName = () => {
    if (packageType === 'standard') {
      const pkg = PACKAGES.find(p => p.id === selectedPackageId);
      return pkg ? pkg.name : '';
    } else {
      const alt = ALTERNATIVE_PRICING.find(a => a.id === selectedPackageId);
      return alt ? alt.name : '';
    }
  };

  // Convert file sizes to human readable
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Read preview helper
  const handlePhotoUploadEvent = (files: FileList) => {
    const spaceLeft = 10 - photos.length;
    if (spaceLeft <= 0) {
      alert('Maximum of 10 photos is allowed.');
      return;
    }

    const newPhotos = [...photos];
    const limit = Math.min(files.length, spaceLeft);

    for (let i = 0; i < limit; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) {
        continue;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prev => [
          ...prev, 
          { 
            name: file.name, 
            size: formatBytes(file.size), 
            preview: reader.result as string 
          }
        ].slice(0, 10)); // enforce max 10
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handlePhotoUploadEvent(e.target.files);
    }
  };

  // Screenshot Upload Handle
  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file for the screenshot.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentScreenshot({
          name: file.name,
          preview: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files) {
      handlePhotoUploadEvent(e.dataTransfer.files);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName) {
      setErrorMsg('Full Name is required.');
      return;
    }
    if (!whatsappNumber) {
      setErrorMsg('WhatsApp Number is required.');
      return;
    }
    if (!dateNeeded) {
      setErrorMsg('Please select when you need this design.');
      return;
    }
    if (!agreement) {
      setErrorMsg('You must confirm the information and payment agreement.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = 'TCS-' + Math.floor(100000 + Math.random() * 900000);
      const newOrder: PhotoshootOrder = {
        id: orderId,
        fullName,
        whatsappNumber,
        email: email || undefined,
        serviceNeeded,
        designType,
        packageSelected: getSelectedPackageName(),
        priceAmount: getSelectedPrice(),
        dateNeeded,
        instructions,
        paymentMethod: PAYMENT_METHODS.find(p => p.id === paymentMethod)?.name || paymentMethod,
        agreementConfirmed: agreement,
        uploadedPhotosCount: photos.length,
        uploadedPhotoNames: photos.map(p => p.name),
        paymentScreenshotName: paymentScreenshot?.name,
        timestamp: new Date().toISOString(),
        status: 'Pending'
      };

      onOrderSubmitted(newOrder);
      setSuccessOrder(newOrder);
      setIsSubmitting(false);

      // Scroll to head of form
      const formSection = document.getElementById('photoshoot-order');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1200);
  };

  const handleResetForm = () => {
    setFullName('');
    setWhatsappNumber('');
    setEmail('');
    setServiceNeeded(PHOTOSHOOT_SERVICES[0]);
    setDesignType(PHOTOSHOOT_CATEGORIES[0]);
    setSelectedPackageId('basic');
    setDateNeeded('');
    setInstructions('');
    setPaymentMethod('momo');
    setAgreement(false);
    setPhotos([]);
    setPaymentScreenshot(null);
    setSuccessOrder(null);
  };

  // Generate premade WhatsApp message
  const getWhatsAppMessageLink = () => {
    if (!successOrder) return '';
    const text = `Hi Thomas Creative Studio! 🎨✨
I just submitted a Photoshoot Design Order on your website!

━━━━━━━━━━━━━━━━━━━━━
📋 *ORDER DETAILS:*
*ID*: ${successOrder.id}
*Name*: ${successOrder.fullName}
*WhatsApp*: ${successOrder.whatsappNumber}
*Service*: ${successOrder.serviceNeeded}
*Cat*: ${successOrder.designType}
*Package*: ${successOrder.packageSelected}
*Price*: ${successOrder.priceAmount}
*Needed By*: ${successOrder.dateNeeded}
*Payment*: ${successOrder.paymentMethod}
━━━━━━━━━━━━━━━━━━━━━
*Instructions*: 
"${successOrder.instructions || 'None provided'}"

I have attached ${successOrder.uploadedPhotosCount} reference photos ${successOrder.paymentScreenshotName ? 'and the payment screenshot receipt' : ''}. Please confirm my order design spec!`;
    
    return `https://wa.me/231772515050?text=${encodeURIComponent(text)}`;
  };

  if (successOrder) {
    return (
      <div id="order-success-card" className="bg-[#2c2b36]/30 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-2xl relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-t-[2rem]" />
        
        <div className="w-20 h-20 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-400 animate-pulse">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h3 className="font-sans font-extrabold text-3xl text-white tracking-tight uppercase mb-2">
          Order Submitted!
        </h3>
        <p className="font-sans text-sm text-neutral-300 max-w-md mx-auto mb-6 font-light">
          Your order ID is <span className="font-mono text-purple-400 font-semibold">{successOrder.id}</span>. We've logged your request successfully. To fast-track your design, please complete WhatsApp verification.
        </p>

        <div className="bg-black/35 rounded-2xl p-6 mb-8 text-left border border-white/5 max-w-md mx-auto space-y-2.5 font-sans">
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium uppercase">Customer</span>
            <span className="text-white font-semibold">{successOrder.fullName}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium uppercase">Selection</span>
            <span className="text-white font-semibold">{successOrder.serviceNeeded}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium uppercase">Package</span>
            <span className="text-purple-400 font-mono font-semibold">{successOrder.packageSelected}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium uppercase">Amount Due</span>
            <span className="text-white font-bold text-lg font-mono">{successOrder.priceAmount}</span>
          </div>
          <div className="flex justify-between text-xs pt-2.5 border-t border-dashed border-white/10">
            <span className="text-neutral-400 font-medium">Timeline</span>
            <span className="text-white font-semibold font-mono">{successOrder.dateNeeded}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-400 font-medium">Photos attached</span>
            <span className="text-white font-semibold">{successOrder.uploadedPhotosCount} files</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            id="btn-whatsapp-success-continue"
            href={getWhatsAppMessageLink()}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 px-6 rounded-2xl shadow-xl transition-all duration-300 text-xs uppercase tracking-wider"
          >
            <span>Continue on WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-purple-400" />
          </a>
          <button
            id="btn-order-another"
            onClick={handleResetForm}
            className="px-6 py-3.5 border border-white/10 hover:bg-white/5 rounded-2xl text-neutral-350 text-sm font-semibold transition-colors duration-200"
          >
            Order New Design
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#2c2b36]/15 backdrop-blur-sm border border-white/5 rounded-[2rem] overflow-hidden shadow-xl transition-all duration-300">
      {/* Top Banner Accent */}
      <div className="h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600" />
      
      <div className="p-6 sm:p-10">
        <div className="mb-8 flex items-center space-x-3.5">
          <div className="w-12 h-12 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-2xl flex items-center justify-center">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-sans font-black text-xl text-white uppercase tracking-tight">
              Order Your Photoshoot Design
            </h3>
            <p className="font-sans text-xs text-neutral-300 font-light mt-0.5">
              Fill in your layout specifications, select references, and choose your delivery package.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-950/40 border border-red-900/30 rounded-xl text-red-350 text-xs font-semibold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8" id="photoshoot-order-form">
          {/* Section 1: Customer Information */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <span className="w-5 h-5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full flex items-center justify-center text-[10px] font-bold">1</span>
              Customer Details
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-semibold text-neutral-300" htmlFor="order-full-name">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  id="order-full-name"
                  type="text"
                  required
                  placeholder="e.g. Thomas Dwiah"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 text-sm focus:bg-black/50 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-semibold text-neutral-300" htmlFor="order-whatsapp">
                  WhatsApp Number <span className="text-red-400">*</span>
                </label>
                <input
                  id="order-whatsapp"
                  type="tel"
                  required
                  placeholder="e.g. +231 77 251 5050"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 text-sm focus:bg-black/50 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-semibold text-neutral-300" htmlFor="order-email">
                Email Address <span className="text-neutral-500 font-normal font-mono">(Optional)</span>
              </label>
              <input
                id="order-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 text-sm focus:bg-black/50 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
              />
            </div>
          </div>

          {/* Section 2: Service & Category Selection */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <span className="w-5 h-5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full flex items-center justify-center text-[10px] font-bold">2</span>
              Design Service & Category
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-semibold text-neutral-300" htmlFor="order-service">
                  Which Service Do You Need? <span className="text-red-400">*</span>
                </label>
                <select
                  id="order-service"
                  value={serviceNeeded}
                  onChange={(e) => {
                    setServiceNeeded(e.target.value);
                    // Match corresponding event pricing if user selects a match
                    if (e.target.value.toLowerCase().includes('birthday')) {
                      setPackageType('alternative');
                      setSelectedPackageId('birthday');
                    } else if (e.target.value.toLowerCase().includes('wedding')) {
                      setPackageType('alternative');
                      setSelectedPackageId('wedding');
                    } else if (e.target.value.toLowerCase().includes('graduation')) {
                      setPackageType('alternative');
                      setSelectedPackageId('graduation');
                    } else if (e.target.value.toLowerCase().includes('funeral')) {
                      setPackageType('alternative');
                      setSelectedPackageId('funeral');
                    } else {
                      setPackageType('standard');
                      setSelectedPackageId('basic');
                    }
                  }}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:bg-black/50 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                >
                  {PHOTOSHOOT_SERVICES.map((serv) => (
                    <option key={serv} value={serv} className="bg-neutral-900 text-white">{serv}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-semibold text-neutral-300" htmlFor="order-category">
                  Select Design Type <span className="text-red-400">*</span>
                </label>
                <select
                  id="order-category"
                  value={designType}
                  onChange={(e) => setDesignType(e.target.value)}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:bg-black/50 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                >
                  {PHOTOSHOOT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-neutral-900 text-white">{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Pricing Packages */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-left">
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2">
                <span className="w-5 h-5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full flex items-center justify-center text-[10px] font-bold">3</span>
                Pricing Package
              </h4>
              
              {/* Tabs to alternate package types */}
              <div className="inline-flex bg-black/40 border border-white/10 p-1 rounded-xl self-start sm:self-auto shadow-inner">
                <button
                  type="button"
                  id="tab-pkg-standard"
                  onClick={() => {
                    setPackageType('standard');
                    setSelectedPackageId('basic');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    packageType === 'standard' 
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md' 
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Standard Packages
                </button>
                <button
                  type="button"
                  id="tab-pkg-alternative"
                  onClick={() => {
                    setPackageType('alternative');
                    setSelectedPackageId('birthday');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    packageType === 'alternative' 
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md' 
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Special Event Rates
                </button>
              </div>
            </div>

            {/* Standard Packages Rendering */}
            {packageType === 'standard' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn" id="standard-packages-grid">
                {PACKAGES.map((pkg) => {
                  const isSelected = selectedPackageId === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      id={`pkg-${pkg.id}`}
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`relative cursor-pointer p-5 border rounded-2xl text-left transition-all duration-300 shadow-lg ${
                        isSelected 
                          ? 'border-purple-500 bg-purple-500/15 ring-1 ring-purple-500/50 shadow-purple-950/20' 
                          : 'border-white/5 bg-[#2c2b36]/10 hover:border-white/15 hover:bg-[#2c2b36]/25'
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-3 right-3 w-5 h-5 bg-gradient-to-tr from-purple-500 to-indigo-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </span>
                      )}
                      <h5 className="font-sans font-extrabold text-sm text-white tracking-tight">{pkg.name}</h5>
                      <div className="mt-2.5 flex items-baseline">
                        <span className="font-sans font-black text-2xl text-white font-mono">${pkg.price}</span>
                        <span className="text-neutral-400 text-[10px] ml-1 uppercase font-bold font-mono">USD</span>
                      </div>
                      <p className="mt-3 text-xs text-neutral-300 font-light leading-relaxed">{pkg.description}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Alternative Special Rates grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn" id="alternative-packages-grid">
                {ALTERNATIVE_PRICING.map((alt) => {
                  const isSelected = selectedPackageId === alt.id;
                  return (
                    <div
                      key={alt.id}
                      id={`alt-pkg-${alt.id}`}
                      onClick={() => setSelectedPackageId(alt.id)}
                      className={`relative cursor-pointer p-5 border rounded-2xl text-left transition-all duration-300 shadow-lg ${
                        isSelected 
                          ? 'border-purple-500 bg-purple-500/15 ring-1 ring-purple-500/50 shadow-purple-950/20' 
                          : 'border-white/5 bg-[#2c2b36]/10 hover:border-white/15 hover:bg-[#2c2b36]/25'
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-3 right-3 w-5 h-5 bg-gradient-to-tr from-purple-500 to-indigo-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </span>
                      )}
                      <h5 className="font-sans font-extrabold text-sm text-white tracking-tight">{alt.name}</h5>
                      <div className="mt-2.5 flex items-baseline">
                        <span className="font-sans font-black text-2xl text-white font-mono">${alt.price}</span>
                        <span className="text-neutral-400 text-[10px] ml-1 uppercase font-bold font-mono">USD</span>
                      </div>
                      <p className="mt-3 text-xs text-neutral-300 font-light leading-relaxed">
                        Fixed flat rate discount design package for standard {alt.name.replace(' Special', '')} briefs.
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="p-4 bg-purple-500/10 rounded-2xl border border-purple-500/20 flex items-center justify-between">
              <span className="text-xs text-neutral-300 font-semibold uppercase font-mono tracking-wider">Total Selected Rate:</span>
              <span className="font-mono text-lg font-bold text-purple-400 bg-purple-500/20 border border-purple-500/20 px-4 py-1.5 rounded-xl">
                {getSelectedPrice()} USD
              </span>
            </div>
          </div>

          {/* Section 4: Date, Instructions & Media */}
          <div className="space-y-4 pt-4 border-t border-neutral-100">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-amber-600 flex items-center gap-2">
              <span className="w-5 h-5 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center text-[10px] font-bold">4</span>
              Design Brief & Timeline
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Date Input */}
              <div className="space-y-1.5 md:col-span-1 text-left">
                <label className="block text-xs font-semibold text-neutral-300" htmlFor="order-date">
                  When Do You Need This Design? <span className="text-red-450">*</span>
                </label>
                <div className="relative">
                  <input
                    id="order-date"
                    type="date"
                    required
                    value={dateNeeded}
                    onChange={(e) => setDateNeeded(e.target.value)}
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:bg-black/50 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Instructions Textarea */}
              <div className="space-y-1.5 md:col-span-2 text-left">
                <label className="block text-xs font-semibold text-neutral-300" htmlFor="order-instructions">
                  Tell us what you want
                </label>
                <textarea
                  id="order-instructions"
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Specify custom background styling, color preference, texts to write, special flyer ratios, inspirations or examples..."
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:bg-black/50 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Photos Upload Area */}
            <div className="space-y-1.5 pt-2 text-left">
              <label className="block text-xs font-semibold text-neutral-300">
                Upload Your Reference Photos <span className="text-neutral-500 font-normal font-mono">(Images only, Max 10 files)</span>
              </label>

              <div
                id="photo-dropzone"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => photoInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 ${
                  isDragOver
                    ? 'border-purple-500 bg-purple-500/10'
                    : 'border-white/10 bg-black/30 hover:border-white/20 hover:bg-black/40 text-neutral-300'
                }`}
              >
                <input
                  type="file"
                  id="file-photos-input"
                  ref={photoInputRef}
                  multiple
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2 pointer-events-none" />
                <p className="text-sm text-neutral-250 font-medium">
                  {isDragOver ? 'Drop files here!' : 'Drag & drop photos or Click to browse'}
                </p>
                <p className="text-[10px] text-neutral-500 mt-1 uppercase font-bold tracking-wider font-mono">
                  Selected ({photos.length} / 10)
                </p>
              </div>

              {/* Upload Previews */}
              {photos.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-3 p-3 bg-black/40 rounded-2xl border border-white/5" id="photo-previews-container">
                  {photos.map((pic, index) => (
                    <div key={index} className="relative group text-center border border-white/10 bg-[#2c2b36]/20 p-1 rounded-xl">
                      <img
                        src={pic.preview}
                        alt={`Preview ${index}`}
                        className="w-full h-16 object-cover rounded-lg"
                        referrerPolicy="no-referrer"
                      />
                      <span className="block text-[8px] text-neutral-400 truncate mt-1 max-w-full px-1 font-mono">
                        {pic.name}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removePhoto(index);
                        }}
                        className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-1 text-[8px] hover:bg-red-600 focus:outline-none shadow-md"
                        title="Remove photo"
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Section 5: Payment */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-2 text-left">
              <span className="w-5 h-5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-full flex items-center justify-center text-[10px] font-bold">5</span>
              Payment details
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Payment Methods */}
              <div className="space-y-3 text-left">
                <label className="block text-xs font-semibold text-neutral-300">
                  Preferred Payment Method <span className="text-red-400">*</span>
                </label>
                <div className="space-y-2.5" id="payment-methods-radio-group">
                  {PAYMENT_METHODS.map((method) => {
                    const isSelected = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between cursor-pointer border rounded-xl p-3.5 transition-all text-xs ${
                          isSelected
                            ? 'border-purple-500 bg-purple-500/15 font-bold text-white shadow-lg'
                            : 'border-white/5 bg-[#2c2b36]/10 hover:bg-white/5 text-neutral-400'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <input
                            type="radio"
                            name="payment_method"
                            value={method.id}
                            checked={isSelected}
                            onChange={() => setPaymentMethod(method.id)}
                            className="text-purple-500 focus:ring-purple-500 border-white/15 bg-black/40"
                          />
                          <span>{method.name}</span>
                        </div>
                        {isSelected && <span className="text-purple-400 text-[10px] uppercase font-mono font-bold">Active</span>}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Upload Screenshot */}
              <div className="space-y-3 text-left">
                <label className="block text-xs font-semibold text-neutral-300">
                  Upload Payment Screenshot <span className="text-neutral-500 font-normal font-mono">(Optional)</span>
                </label>
                
                <div
                  id="screenshot-uploader"
                  onClick={() => screenshotInputRef.current?.click()}
                  className="border border-white/10 rounded-2xl p-6 bg-black/30 hover:bg-black/40 cursor-pointer text-center transition-colors"
                >
                  <input
                    type="file"
                    id="file-screenshot-input"
                    ref={screenshotInputRef}
                    accept="image/*"
                    onChange={handleScreenshotChange}
                    className="hidden"
                  />
                  {paymentScreenshot ? (
                    <div className="space-y-2">
                       <div className="relative inline-block border border-white/10 p-1 bg-black/40 rounded-lg">
                        <img
                          src={paymentScreenshot.preview}
                          alt="Screenshot preview"
                          className="w-16 h-16 object-cover rounded-lg mx-auto"
                          referrerPolicy="no-referrer"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPaymentScreenshot(null);
                          }}
                          className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                        </button>
                      </div>
                      <p className="text-xs text-purple-400 font-semibold truncate max-w-xs mx-auto font-mono">
                        Receipt attached: {paymentScreenshot.name}
                      </p>
                    </div>
                  ) : (
                    <div className="text-neutral-400 text-xs">
                      <ImageIcon className="w-7 h-7 mx-auto mb-1.5 text-purple-400" />
                      <p className="font-semibold text-neutral-300">Select payment confirmation screenshot</p>
                      <p className="text-[10px] text-neutral-500 mt-1 font-mono">JPEG, PNG receipt formats only</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Agreement Checkbox */}
          <div className="pt-4 border-t border-white/5 text-left">
            <label className="flex items-start space-x-3 cursor-pointer text-xs group" htmlFor="agreement-checkbox">
              <input
                id="agreement-checkbox"
                type="checkbox"
                required
                checked={agreement}
                onChange={(e) => setAgreement(e.target.checked)}
                className="mt-0.5 rounded border-white/10 bg-black/40 text-purple-500 focus:ring-purple-500 h-4 w-4"
              />
              <span className="text-neutral-400 group-hover:text-neutral-300 leading-normal font-light">
                I confirm that the information provided is correct and I understand that design and photoshoot mockup development starts once the payment has been confirmed by our studio.
              </span>
            </label>
          </div>

          {/* Submit */}
          <div className="pt-2 text-right">
            <button
              id="order-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-550 hover:to-indigo-550 disabled:opacity-50 text-white font-extrabold py-3.5 px-8 rounded-2xl shadow-xl transition-all duration-300 w-full sm:w-auto uppercase tracking-wider text-xs"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Logging Brief...</span>
                </>
              ) : (
                <>
                  <span>Submit Order</span>
                  <ArrowRight className="w-4.5 h-4.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
