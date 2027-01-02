/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import ScrollAnimation from './components/ScrollAnimation';
import { CountrySelect, PhoneCodeSelect } from './components/CountrySelectors';
import { supabase } from './lib/supabase';
import { 
  Search, 
  ShoppingBag, 
  ArrowRight, 
  Mail, 
  Phone, 
  Sparkles, 
  CheckCircle2, 
  Menu, 
  X,
  ExternalLink,
  Layers,
  Code2,
  Smartphone,
  ChevronRight,
  Instagram,
  Linkedin,
  Megaphone,
  Briefcase,
  TrendingUp,
  Check
} from 'lucide-react';

export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCartPackage, setSelectedCartPackage] = useState('Standard - ₹40,000');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const initialContactForm = {
    name: '',
    phoneCode: '+91',
    phone: '',
    email: '',
    companyName: '',
    country: 'India',
    websiteOrSocial: '',
    industry: '',
    serviceInterest: '',
    budgetRange: '',
    targetLaunchDate: '',
    message: '',
    package: '',
  };
  const [contactForm, setContactForm] = useState(initialContactForm);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openActionModal = (title: string, pkgName = '') => {
    setModalTitle(title);
    setContactForm(prev => ({
      ...prev,
      package: pkgName,
      budgetRange: pkgName || prev.budgetRange,
    }));
    setIsModalOpen(true);
    setFormSubmitted(false);
    setSubmitError(null);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const { error } = await supabase.from('inquiries').insert({
      name: contactForm.name.trim(),
      phone: contactForm.phone.trim() ? `${contactForm.phoneCode} ${contactForm.phone.trim()}` : null,
      contact: contactForm.email.trim(),
      company_name: contactForm.companyName.trim() || null,
      country: contactForm.country || null,
      website_or_social: contactForm.websiteOrSocial.trim() || null,
      industry: contactForm.industry || null,
      service_interest: contactForm.serviceInterest || null,
      budget_range: contactForm.budgetRange || null,
      target_launch_date: contactForm.targetLaunchDate || null,
      message: contactForm.message.trim(),
      package: contactForm.package || null,
      inquiry_type: modalTitle || 'Launch Brief Consultation',
    });

    setIsSubmitting(false);

    if (error) {
      setSubmitError('Could not save your inquiry right now. Please try again.');
      return;
    }

    setFormSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setContactForm(initialContactForm);
    }, 2500);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || newsletterStatus === 'submitting') return;

    setNewsletterStatus('submitting');
    setNewsletterMessage('');

    const { error } = await supabase.from('newsletter_subscribers').insert({ email });

    if (error) {
      if (error.code === '23505') {
        setNewsletterStatus('success');
        setNewsletterMessage('You are already subscribed to Vivid Media insights.');
        setNewsletterEmail('');
        return;
      }
      setNewsletterStatus('error');
      setNewsletterMessage('Subscription failed. Please try again.');
      return;
    }

    setNewsletterStatus('success');
    setNewsletterMessage('Subscribed to Vivid Media insights!');
    setNewsletterEmail('');
  };

  return (
    <>
      <ScrollAnimation />
      <div className="min-h-screen bg-transparent text-[#1c1917] font-sans selection:bg-amber-600 selection:text-white relative z-10 overflow-x-clip antialiased">
      {/* Warm Beige / Travertine Ambient Glow Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1600px] h-[900px] bg-gradient-to-b from-amber-200/20 via-orange-200/10 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[35%] left-[-15%] w-[700px] h-[700px] bg-amber-300/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[65%] right-[-15%] w-[800px] h-[800px] bg-orange-200/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Top Header - Glassy Beige Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-2xl bg-[#fbf8f5]/70 border-b border-neutral-300/70 px-6 lg:px-16 py-4 flex items-center justify-between transition-all shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        {/* Brand */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveNav('Home')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-700 to-orange-600 flex items-center justify-center shadow-[0_4px_15px_rgba(180,83,9,0.3)] group-hover:scale-105 transition-transform">
            <span className="text-white font-display font-extrabold text-lg tracking-tight">V</span>
          </div>
          <div>
            <span className="text-sm font-bold tracking-wider text-neutral-900 font-display block">VIVID MEDIA</span>
            <span className="text-[10px] tracking-widest text-amber-700 font-sans font-semibold uppercase block">PR & Marketing</span>
          </div>
        </div>

        {/* Navigation capsule */}
        <nav className="hidden md:flex items-center bg-white/70 border border-neutral-300/80 rounded-full px-3 py-1.5 gap-1.5 backdrop-blur-2xl shadow-xl">
          {['Home', 'What We Do', 'Challenges', 'Campaigns', 'Pricing', 'Contacts'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveNav(item);
                if (item === 'Contacts') {
                  const el = document.getElementById('contacts-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                } else if (item === 'What We Do') {
                  const el = document.getElementById('what-we-do');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                } else if (item === 'Challenges') {
                  const el = document.getElementById('challenges-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                } else if (item === 'Campaigns') {
                  const el = document.getElementById('campaigns-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                } else if (item === 'Pricing') {
                  const el = document.getElementById('pricing-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`px-4 py-2 rounded-full text-sm font-sans font-medium tracking-wide transition-all duration-300 ${
                activeNav === item 
                  ? 'bg-neutral-900 text-white shadow-md scale-105 font-semibold' 
                  : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-200/50'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2.5 rounded-full bg-white/70 border border-neutral-300/80 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-200/60 transition-colors backdrop-blur-md shadow-sm"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-2.5 rounded-full bg-white/70 border border-neutral-300/80 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-200/60 transition-colors relative backdrop-blur-md shadow-sm"
            title="Selected Package"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.8)]"></span>
          </button>

          <button
            onClick={() => openActionModal("Launch Brief Consultation")}
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-700 via-amber-600 to-orange-600 text-white font-medium text-xs tracking-wider shadow-lg shadow-amber-700/25 hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>LET'S TALK</span>
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
              <ArrowRight className="w-3 h-3 text-white" />
            </div>
          </button>

          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-full bg-white/70 border border-neutral-300/80 text-neutral-700 shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bg-[#fbf8f5]/95 backdrop-blur-3xl border-b border-neutral-300 p-6 z-40 flex flex-col gap-3 shadow-2xl">
          {['Home', 'What We Do', 'Challenges', 'Campaigns', 'Pricing', 'Contacts'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveNav(item);
                setMobileMenuOpen(false);
                if (item === 'Contacts') {
                  const el = document.getElementById('contacts-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`text-left px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                activeNav === item ? 'bg-amber-700 text-white shadow-md' : 'text-neutral-700 hover:bg-neutral-200/50'
              }`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openActionModal("Launch Brief Consultation");
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-700 to-orange-600 text-white font-semibold text-xs tracking-wider text-center shadow-lg uppercase mt-2"
          >
            LET'S TALK
          </button>
        </div>
      )}

      {/* Main Container using Swiss Grid Layout */}
      <main className="max-w-[1440px] mx-auto px-6 lg:px-16 py-12 grid grid-cols-1 gap-32">

        {/* ================= HERO SECTION ================= */}
        <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-8 flex flex-col justify-between z-10 space-y-8">
            
            {/* Kicker & Badge row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.8)]"></span>
                VIVID MEDIA — 2027
              </span>
              <span className="text-xs text-neutral-700 font-medium px-4 py-2 bg-white/70 border border-neutral-300/80 rounded-full backdrop-blur-xl shadow-sm">
                PR, branding and digital marketing <span className="text-neutral-400">· shape your message</span>
              </span>
            </div>

            {/* Massive Swiss Modernism Headline */}
            <h1 className="text-5xl sm:text-7xl lg:text-[92px] font-extrabold tracking-[-0.03em] leading-[1.05] text-neutral-900 font-display uppercase">
              WE HELP PEOPLE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600">
                RECOGNISE
              </span> <br />
              YOUR BRAND
            </h1>

            {/* Agency description & actions */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
              <div className="md:col-span-7">
                <p className="text-neutral-700 font-sans text-base sm:text-lg leading-relaxed max-w-prose">
                  At Vivid Media, we shape your message and show how it works in a social post, a short film or a pitch to a journalist — so customers understand why they should choose you.
                </p>
              </div>
              <div className="md:col-span-5 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openActionModal("Launch Brief Consultation")}
                  className="px-7 py-4 rounded-full bg-gradient-to-r from-amber-700 via-amber-600 to-orange-600 hover:opacity-95 text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-3 shadow-2xl shadow-amber-700/25 transition-all transform hover:-translate-y-0.5"
                >
                  <span>WHAT ARE YOU LAUNCHING?</span>
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowRight className="w-3 h-3 text-white" />
                  </div>
                </button>
                
                <button
                  onClick={() => {
                    const el = document.getElementById('pricing-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-7 py-4 rounded-full bg-white/70 border border-neutral-300/80 hover:bg-neutral-100 text-neutral-900 font-semibold text-xs tracking-widest uppercase flex items-center gap-3 transition-all backdrop-blur-xl shadow-sm"
                >
                  <span>VIEW PACKAGES</span>
                  <div className="w-5 h-5 rounded-full bg-neutral-200 flex items-center justify-center">
                    <ArrowRight className="w-3 h-3 text-neutral-800" />
                  </div>
                </button>
              </div>
            </div>

            {/* Hero Stats Glass Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              <div className="p-6 rounded-[2rem] bg-white/70 border border-neutral-300/80 backdrop-blur-2xl shadow-xl hover:border-amber-600/40 transition-all group">
                <div className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-[-0.02em] font-display tabular-nums group-hover:text-amber-700 transition-colors">500+</div>
                <div className="text-xs font-sans text-neutral-600 mt-1 font-medium leading-relaxed">Influencers connections & support</div>
              </div>
              <div className="p-6 rounded-[2rem] bg-white/70 border border-neutral-300/80 backdrop-blur-2xl shadow-xl hover:border-amber-600/40 transition-all group">
                <div className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-[-0.02em] font-display tabular-nums group-hover:text-orange-600 transition-colors">98%</div>
                <div className="text-xs font-sans text-neutral-600 mt-1 font-medium leading-relaxed">Client retention rate</div>
              </div>
              <div className="hidden sm:flex flex-col justify-center p-6 rounded-[2rem] bg-gradient-to-br from-amber-700/10 to-orange-600/5 border border-amber-600/20 backdrop-blur-2xl shadow-xl">
                <div className="text-xs font-sans uppercase tracking-wider text-amber-800 font-semibold">Media Pitching</div>
                <div className="text-sm font-sans text-neutral-700 mt-1 font-medium leading-snug">Top-tier journalist outreach</div>
              </div>
              <div className="hidden sm:flex flex-col justify-center p-6 rounded-[2rem] bg-white/70 border border-neutral-300/80 backdrop-blur-2xl shadow-xl">
                <div className="text-xs font-sans uppercase tracking-wider text-orange-700 font-semibold">Content Scale</div>
                <div className="text-sm font-sans text-neutral-700 mt-1 font-medium leading-snug">Reels, Stories & PR campaigns</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Portrait & Glassy Floating Card */}
          <div className="lg:col-span-4 relative flex flex-col items-center justify-center">
            
            <div className="relative w-full rounded-[2.5rem] overflow-hidden border border-neutral-300 shadow-[0_25px_60px_rgba(0,0,0,0.12)] group aspect-[4/5] bg-neutral-200">
              <img 
                src="/src/assets/images/hero_portrait_man_1798476993829.jpg" 
                alt="Vivid Media Campaign Director" 
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-80"></div>
              
              {/* Floating Glass Contact Card */}
              <div className="absolute top-5 right-5 bg-white/85 backdrop-blur-3xl border border-neutral-300 p-5 rounded-[2rem] shadow-2xl max-w-[230px]">
                <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                  Available for campaigns
                </div>
                
                <div className="w-full aspect-video rounded-2xl overflow-hidden mb-3 border border-neutral-300">
                  <img 
                    src="/src/assets/images/person_holding_phone_1798476992949.jpg" 
                    alt="Phone grip" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="text-xs font-sans font-semibold text-neutral-900 mb-1 truncate">vividmedia06@gmail.com</div>
                <div className="text-[11px] font-sans tabular-nums text-neutral-600 mb-3">+91 8218721980</div>

                <button
                  onClick={() => openActionModal("Direct Inquiry")}
                  className="w-full py-2.5 px-3 rounded-full bg-amber-700 hover:bg-amber-800 text-white font-bold text-[10px] tracking-widest uppercase flex items-center justify-between shadow-md transition-colors"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>

          </div>

        </section>


        {/* ================= AGENCY CORE GUARANTEES (SWISS GRID STRIP) ================= */}
        <section className="py-10 border-y border-neutral-300 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center bg-white/50 backdrop-blur-2xl rounded-[2.5rem] px-8 shadow-lg">
          <div className="flex items-center gap-4 p-4">
            <div className="w-3.5 h-3.5 rounded-full bg-amber-700 shadow-[0_0_10px_rgba(180,83,9,0.6)] flex-shrink-0"></div>
            <div>
              <div className="text-xs font-display font-semibold text-neutral-900 uppercase tracking-wider">Strategic Clarity</div>
              <div className="text-xs font-sans text-neutral-600 mt-0.5 leading-relaxed">Campaigns built around customer questions & buying intent.</div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 lg:border-x lg:border-neutral-300">
            <div className="w-3.5 h-3.5 rounded-full bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.6)] flex-shrink-0"></div>
            <div>
              <div className="text-xs font-display font-semibold text-neutral-900 uppercase tracking-wider">Multi-Channel Reach</div>
              <div className="text-xs font-sans text-neutral-600 mt-0.5 leading-relaxed">PR pitches, social media management & video production.</div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <div className="w-3.5 h-3.5 rounded-full bg-amber-600 shadow-[0_0_10px_rgba(217,119,6,0.6)] flex-shrink-0"></div>
            <div>
              <div className="text-xs font-display font-semibold text-neutral-900 uppercase tracking-wider">Transparent Execution</div>
              <div className="text-xs font-sans text-neutral-600 mt-0.5 leading-relaxed">Clear monthly calendars and review milestones.</div>
            </div>
          </div>
        </section>


        {/* ================= WHAT WE DO SECTION ================= */}
        <section id="what-we-do" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-6">
          
          <div className="lg:col-span-12 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              WHAT WE DO
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-neutral-900 font-display uppercase max-w-4xl">
              WE HELP PEOPLE RECOGNISE YOUR BRAND AND <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-600">
                UNDERSTAND WHY THEY SHOULD CHOOSE IT
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-neutral-700 font-sans text-base sm:text-lg leading-relaxed max-w-prose">
              At Vivid Media, we shape your message and show how it works in a social post, a short film or a pitch to a journalist.
            </p>
            <div className="p-8 rounded-[2.5rem] bg-white/70 border border-neutral-300/80 relative overflow-hidden backdrop-blur-3xl shadow-xl">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-700 shadow-[0_0_10px_rgba(180,83,9,0.5)]"></div>
              <p className="text-sm sm:text-base text-neutral-800 font-display font-medium tracking-[-0.01em] leading-relaxed">
                "PR, branding and digital marketing unified under one roof to drive tangible customer action and brand loyalty."
              </p>
            </div>
            <div>
              <button
                onClick={() => openActionModal("Branding and PR Consultation")}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs tracking-widest uppercase transition-colors shadow-md"
              >
                <span>EXPLORE OUR SERVICES</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </button>
            </div>
          </div>

          {/* Bento Gallery for Services */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="rounded-[2.5rem] overflow-hidden border border-neutral-300 bg-neutral-900 relative group aspect-[4/5] flex flex-col justify-between p-8 shadow-xl">
              <div className="absolute inset-0 z-0">
                <img 
                  src="/src/assets/images/phone_mockup_desk_1798476993312.jpg" 
                  alt="Brand identity desk setup" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent"></div>
              </div>
              <div className="z-10">
                <span className="px-4 py-1.5 rounded-full bg-amber-700/40 backdrop-blur-2xl text-[11px] font-semibold text-white border border-amber-500/40">
                  Brand Identity & PR
                </span>
              </div>
              <div className="z-10">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-white font-display">Visual Style & Tone of Voice</h3>
              </div>
            </div>

            <div className="rounded-[2.5rem] bg-[#f3eee6] text-neutral-950 p-8 flex flex-col justify-between shadow-xl border border-neutral-300 aspect-[4/5]">
              <div>
                <div className="text-4xl font-bold font-display tracking-[-0.02em] tabular-nums mb-2">500+</div>
                <p className="text-xs font-sans text-neutral-700 leading-relaxed font-medium">
                  Trusted partners & influencers that amplify your brand reach.
                </p>
              </div>

              <div className="py-4 border-y border-neutral-300 my-4 flex items-center justify-between text-[11px] font-bold text-neutral-700 uppercase tracking-widest">
                <span>PRESS</span>
                <span>REELS</span>
                <span>STORY</span>
              </div>

              <button
                onClick={() => openActionModal("Start Launch Campaign")}
                className="w-full py-4 rounded-full bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs tracking-widest uppercase flex items-center justify-between px-6 shadow-lg transition-colors"
              >
                <span>LAUNCH BRIEF</span>
                <div className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </button>
            </div>

          </div>

          <div className="lg:col-span-12 rounded-[2.5rem] overflow-hidden border border-neutral-300 bg-neutral-900 relative group h-[320px] shadow-xl">
            <img 
              src="/src/assets/images/camera_lens_product_1798476995986.jpg" 
              alt="Creative production lens" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/70 to-transparent"></div>
            
            <div className="absolute inset-0 p-8 lg:p-12 flex flex-col justify-center max-w-xl">
              <div className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white font-display mb-2">Creative Production & Social Management</div>
              <p className="text-neutral-300 font-sans text-sm sm:text-base leading-relaxed max-w-prose">
                We photograph products, film short videos, and manage publishing calendars around customer questions.
              </p>
            </div>
          </div>

        </section>


        {/* ================= WHERE CUSTOMERS LOSE INTEREST (CHALLENGES TABLE) ================= */}
        <section id="challenges-section" className="space-y-8 pt-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
              STRATEGIC SOLUTIONS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-neutral-900 font-display uppercase">
              WHERE CUSTOMERS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-700">
                LOSE INTEREST
              </span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[2.5rem] border border-neutral-300/80 bg-white/60 backdrop-blur-3xl shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-300 bg-white/80 text-xs uppercase tracking-wider text-amber-800 font-bold">
                  <th className="p-8">Brand challenge</th>
                  <th className="p-8">How we would respond</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {[
                  { challenge: "People scroll past the post.", response: "Open with the product in use or a question buyers ask." },
                  { challenge: "Competitors look similar.", response: "Show the detail a buyer can compare, such as fit or finish." },
                  { challenge: "Posts appear irregularly.", response: "Agree on a calendar and name the person who approves it." },
                  { challenge: "The offer is hard to explain.", response: "Lead with the benefit and show how the product delivers it." },
                  { challenge: "Customers hesitate to buy.", response: "Answer common objections with a demo or a verified review." },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/80 transition-colors">
                    <td className="p-8 font-semibold text-neutral-900">{row.challenge}</td>
                    <td className="p-8 text-neutral-700 font-light">{row.response}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>


        {/* ================= SERVICES SECTION (BRANDING, PR, DIGITAL CAMPAIGNS) ================= */}
        <section className="space-y-12 pt-6">
          
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              OUR CAPABILITIES
            </span>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-neutral-900 font-display uppercase">
                BRANDING, PR & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-600">
                  DIGITAL CAMPAIGNS
                </span>
              </h2>
              <div className="text-neutral-700 text-sm px-5 py-3 rounded-2xl bg-white/70 border border-neutral-300/80 backdrop-blur-xl shadow-sm">
                A single shoot supplies close-ups, demos, and launch Reels.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Capability 1 */}
            <div 
              onClick={() => openActionModal("Brand Identity & PR Service")}
              className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between min-h-[420px] group cursor-pointer hover:border-amber-600/50 hover:bg-white transition-all duration-300 shadow-xl backdrop-blur-3xl"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-700/10 border border-amber-700/20 flex items-center justify-center text-amber-700 mb-6 group-hover:scale-110 transition-transform">
                  <Megaphone className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-neutral-900 font-display mb-3">Brand Identity & PR</h3>
                <p className="text-neutral-700 font-sans text-sm leading-relaxed mb-4 max-w-prose">
                  We define what sets your offer apart, then develop a visual style and tone of voice that your team can use across channels. We write press releases and pitch journalists.
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-neutral-200">
                <span className="text-xs font-semibold text-neutral-800 uppercase tracking-wider">Explore Service</span>
                <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Capability 2 (Highlighted Warm Accent) */}
            <div 
              onClick={() => openActionModal("Social Media Management Service")}
              className="rounded-[2.5rem] bg-gradient-to-br from-amber-800 via-amber-700 to-orange-700 text-white p-8 flex flex-col justify-between min-h-[420px] group cursor-pointer shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-amber-600/30 backdrop-blur-3xl"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white font-display mb-3">Social Media Management</h3>
                <p className="text-white/90 font-sans text-sm leading-relaxed mb-4 max-w-prose">
                  We plan posts around customer questions, manage the publishing calendar and respond to comments on your channels to build active community engagement.
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/20">
                <span className="text-xs font-semibold text-white uppercase tracking-wider">Explore Service</span>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-amber-800 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Capability 3 */}
            <div 
              onClick={() => openActionModal("Creative Production Service")}
              className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between min-h-[420px] group cursor-pointer hover:border-amber-600/50 hover:bg-white transition-all duration-300 shadow-xl backdrop-blur-3xl"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-700/10 border border-amber-700/20 flex items-center justify-center text-amber-700 mb-6 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-neutral-900 font-display mb-3">Creative Production</h3>
                <p className="text-neutral-700 font-sans text-sm leading-relaxed mb-4 max-w-prose">
                  We photograph products and film short videos. A single shoot can supply a product close-up, a demonstration and a launch Reel.
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-neutral-200">
                <span className="text-xs font-semibold text-neutral-800 uppercase tracking-wider">Explore Service</span>
                <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

          </div>

        </section>


        {/* ================= YOUR FIRST CAMPAIGN PROCESS ================= */}
        <section className="space-y-12 pt-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
              STEP-BY-STEP WORKFLOW
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-neutral-900 font-display uppercase">
              YOUR FIRST <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-700">
                CAMPAIGN
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Agree on the brief", desc: "Choose the audience and the action you want people to take." },
              { step: "02", title: "Review the concept", desc: "You review the idea, sample copy and visuals before production." },
              { step: "03", title: "Approve the calendar", desc: "We agree on formats and publishing dates. You sign off on final content." },
              { step: "04", title: "Review the response", desc: "We check what people did next and decide what to change for the next post." },
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-[2.5rem] bg-white/70 border border-neutral-300/80 flex flex-col justify-between space-y-6 shadow-xl backdrop-blur-3xl hover:border-amber-600/40 transition-colors">
                <div className="text-4xl font-bold font-display tracking-[-0.02em] tabular-nums text-amber-700">{item.step}</div>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-neutral-900 font-display mb-2">{item.title}</h3>
                  <p className="text-xs font-sans text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* ================= FEATURED CONCEPT CAMPAIGN: AFTER SIX ================= */}
        <section id="campaigns-section" className="space-y-12 pt-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              VIVID MEDIA / CONCEPT CAMPAIGN
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-neutral-900 font-display uppercase">
              AFTER SIX: "WHERE DO WE GO AFTER WORK?"
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 lg:p-12 shadow-xl backdrop-blur-3xl">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-neutral-700 font-sans text-base leading-relaxed max-w-prose">
                Imagine a new café for people who want to meet after work. The launch pairs a signature iced latte with a simple invitation to visit after 6 pm.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-5 rounded-2xl bg-white/80 border border-neutral-300 shadow-sm">
                  <h4 className="text-sm font-semibold tracking-[-0.02em] text-amber-800 font-display mb-1">15-second Reel</h4>
                  <p className="text-xs font-sans text-neutral-700 leading-relaxed">Show a laptop closing at 6 pm. Cut to espresso pouring over ice, then two friends meeting under the café sign.</p>
                </div>

                <div className="p-5 rounded-2xl bg-white/80 border border-neutral-300 shadow-sm">
                  <h4 className="text-sm font-semibold tracking-[-0.02em] text-amber-800 font-display mb-1">Instagram Story</h4>
                  <p className="text-xs font-sans text-neutral-700 leading-relaxed">Ask “Who’s joining you tonight?” Follow the poll with opening hours and a map link.</p>
                </div>

                <div className="p-5 rounded-2xl bg-white/80 border border-neutral-300 shadow-sm">
                  <h4 className="text-sm font-semibold tracking-[-0.02em] text-amber-800 font-display mb-1">Pitch to a local food editor</h4>
                  <p className="text-xs font-sans text-neutral-700 leading-relaxed">“Where can you meet after work without going to a bar? Meet the team behind After Six, a new evening café.”</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-neutral-300 aspect-[4/3] relative shadow-xl">
              <img 
                src="/src/assets/images/camera_lens_product_1798476995986.jpg" 
                alt="After Six Concept Campaign" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-transparent to-transparent flex items-end p-8">
                <div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-amber-400">Launch Case Study</span>
                  <div className="text-2xl font-semibold tracking-[-0.02em] text-white font-display">After Six Evening Café</div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* ================= PACKAGE FEES AND MONTHLY CONTENT (PRICING) ================= */}
        <section id="pricing-section" className="space-y-12 pt-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
              TRANSPARENT PRICING
            </span>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-neutral-900 font-display uppercase">
                PACKAGE FEES AND <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-700">
                  MONTHLY CONTENT
                </span>
              </h2>
              <p className="text-xs font-sans text-neutral-600 max-w-md leading-relaxed">
                Every plan includes social media management. Standard and Premium both average <span className="tabular-nums font-medium">₹20,000</span> per month.
              </p>
            </div>
          </div>

          {/* Pricing Glass Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Basic Package */}
            <div className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between shadow-xl relative backdrop-blur-3xl hover:border-amber-600/40 transition-colors">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-sans uppercase tracking-wider text-amber-800 font-semibold">For regular publishing</span>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-neutral-900 font-display mt-1">Basic</h3>
                  <div className="text-4xl font-bold tracking-[-0.02em] text-neutral-900 font-display tabular-nums mt-4">₹15,000</div>
                  <div className="text-xs font-sans tabular-nums text-neutral-600 mt-1">Term: 1 month (₹15,000 / mo)</div>
                </div>

                <ul className="space-y-3.5 text-xs font-sans text-neutral-700 border-t border-neutral-300 pt-6 leading-relaxed">
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-700" /> Account management & basic content strategy</li>
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-700" /> Brand communication</li>
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-700" /> Monthly performance report</li>
                  <li className="flex items-center gap-2.5 text-neutral-800"><strong className="tabular-nums">8</strong> Posts per month</li>
                  <li className="flex items-center gap-2.5 text-neutral-800"><strong className="tabular-nums">4</strong> Stories per month</li>
                  <li className="flex items-center gap-2.5 text-neutral-500">Reels per month: Unspecified</li>
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => openActionModal("Select Package: Basic", "Basic - ₹15,000")}
                  className="w-full py-4 rounded-full bg-neutral-200 hover:bg-neutral-900 hover:text-white text-neutral-900 font-sans font-semibold text-xs tracking-wider uppercase transition-colors"
                >
                  CHOOSE BASIC
                </button>
              </div>
            </div>

            {/* Standard Package (Featured Warm Accent) */}
            <div className="rounded-[2.5rem] bg-gradient-to-br from-amber-900 via-amber-800 to-orange-800 text-white p-8 flex flex-col justify-between shadow-[0_25px_60px_rgba(180,83,9,0.25)] relative backdrop-blur-3xl border border-amber-600/30">
              <div className="absolute -top-3.5 right-8 bg-neutral-900 text-white text-[10px] font-sans font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-lg">
                Most Popular
              </div>

              <div className="space-y-6">
                <div>
                  <span className="text-xs font-sans uppercase tracking-wider text-orange-300 font-semibold">For a planned campaign</span>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white font-display mt-1">Standard</h3>
                  <div className="text-4xl font-bold tracking-[-0.02em] text-white font-display tabular-nums mt-4">₹40,000</div>
                  <div className="text-xs font-sans tabular-nums text-neutral-200 mt-1">Term: 2 months (₹20,000 / mo)</div>
                </div>

                <ul className="space-y-3.5 text-xs font-sans text-neutral-200 border-t border-white/20 pt-6 leading-relaxed">
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-orange-400" /> Content & campaign planning</li>
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-orange-400" /> Brand positioning & community management</li>
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-orange-400" /> Influencer collaboration planning</li>
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-orange-400" /> Monthly analytics reports</li>
                  <li className="flex items-center gap-2.5 text-white font-medium"><strong className="tabular-nums">12–15</strong> Posts per month</li>
                  <li className="flex items-center gap-2.5 text-white font-medium"><strong className="tabular-nums">8–10</strong> Stories per month</li>
                  <li className="flex items-center gap-2.5 text-white font-medium"><strong className="tabular-nums">4</strong> Reels per month</li>
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => openActionModal("Select Package: Standard", "Standard - ₹40,000")}
                  className="w-full py-4 rounded-full bg-white text-neutral-950 hover:bg-neutral-100 font-sans font-bold text-xs tracking-wider uppercase shadow-xl transition-colors"
                >
                  CHOOSE STANDARD
                </button>
              </div>
            </div>

            {/* Premium Package */}
            <div className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between shadow-xl relative backdrop-blur-3xl hover:border-amber-600/40 transition-colors">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-sans uppercase tracking-wider text-amber-800 font-semibold">For a launch with PR</span>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-neutral-900 font-display mt-1">Premium</h3>
                  <div className="text-4xl font-bold tracking-[-0.02em] text-neutral-900 font-display tabular-nums mt-4">₹60,000</div>
                  <div className="text-xs font-sans tabular-nums text-neutral-600 mt-1">Term: 3 months (₹20,000 / mo)</div>
                </div>

                <ul className="space-y-3.5 text-xs font-sans text-neutral-700 border-t border-neutral-300 pt-6 leading-relaxed">
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-700" /> Digital marketing & advanced strategy</li>
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-700" /> <strong>PR outreach & journalist pitching</strong></li>
                  <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-700" /> Influencer coordination & awareness</li>
                  <li className="flex items-center gap-2.5 text-neutral-800"><strong className="tabular-nums">20</strong> Posts per month</li>
                  <li className="flex items-center gap-2.5 text-neutral-800"><strong className="tabular-nums">12–15</strong> Stories per month</li>
                  <li className="flex items-center gap-2.5 text-neutral-800"><strong className="tabular-nums">8</strong> Reels per month</li>
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => openActionModal("Select Package: Premium", "Premium - ₹60,000")}
                  className="w-full py-4 rounded-full bg-neutral-200 hover:bg-neutral-900 hover:text-white text-neutral-900 font-sans font-semibold text-xs tracking-wider uppercase transition-colors"
                >
                  CHOOSE PREMIUM
                </button>
              </div>
            </div>

          </div>

          <div className="p-6 rounded-2xl bg-white/70 border border-neutral-300/80 text-xs text-neutral-700 text-center backdrop-blur-2xl shadow-sm">
            Before signing, confirm platforms, revision limits, and payment dates. Agree on GST, ad spend, creator fees and shoot costs in writing.
          </div>
        </section>


        {/* ================= CONTACTS SECTION ================= */}
        <section id="contacts-section" className="space-y-8 pt-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700 bg-white/70 border border-neutral-300/80 px-4 py-2 rounded-full backdrop-blur-xl shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-neutral-900 font-display uppercase">
              WHAT ARE YOU <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-600">
                LAUNCHING NEXT?
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mail Block */}
            <div className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between shadow-xl backdrop-blur-3xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-700/10 border border-amber-700/20 flex items-center justify-center text-amber-700">
                  <Mail className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-sans uppercase tracking-widest text-neutral-600 font-semibold">Email Inquiry</span>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-neutral-900 font-display">Mail for information</h3>
                </div>
              </div>
              <p className="text-sm font-sans font-medium text-amber-800 select-all">
                Mail for information :-vividmedia06@gmail.com
              </p>
            </div>

            {/* Office Phone Number Block */}
            <div className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between shadow-xl backdrop-blur-3xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-700/10 border border-amber-700/20 flex items-center justify-center text-amber-700">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-sans uppercase tracking-widest text-neutral-600 font-semibold">Direct Office Lines</span>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-neutral-900 font-display">Office phone number</h3>
                </div>
              </div>
              <p className="text-sm font-sans font-medium tabular-nums text-neutral-900 select-all">
                Office phone number :- 8218721980 , 7303985864
              </p>
            </div>

            {/* Instagram Visiting Bar */}
            <a 
              href="https://www.instagram.com/vivid_mediaa_?knvt=MWM1dmYwZXl6ZDMyZg==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between shadow-xl group hover:border-pink-500/50 hover:bg-white transition-all duration-300 cursor-pointer backdrop-blur-3xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform">
                    <Instagram className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-sans uppercase tracking-widest text-neutral-600 font-semibold">Social Channel</span>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-neutral-900 font-display">Instagram Profile</h3>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-neutral-500 group-hover:text-pink-600 transition-colors" />
              </div>
              <p className="text-sm font-medium text-pink-600 underline underline-offset-4">
                Visit Instagram :- @vivid_mediaa_
              </p>
            </a>

            {/* LinkedIn Visiting Bar */}
            <a 
              href="https://www.linkedin.com/in/vivid-media-a9bb56454" 
              target="_blank" 
              rel="noopener noreferrer"
              className="rounded-[2.5rem] bg-white/70 border border-neutral-300/80 p-8 flex flex-col justify-between shadow-xl group hover:border-blue-500/50 hover:bg-white transition-all duration-300 cursor-pointer backdrop-blur-3xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-sans uppercase tracking-widest text-neutral-600 font-semibold">Professional Network</span>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-neutral-900 font-display">LinkedIn Profile</h3>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-neutral-500 group-hover:text-blue-600 transition-colors" />
              </div>
              <p className="text-sm font-medium text-blue-600 underline underline-offset-4">
                Visit LinkedIn :- Vivid Media Professional
              </p>
            </a>
          </div>
        </section>


        {/* ================= FOOTER ================= */}
        <footer className="pt-16 pb-12 border-t border-neutral-300 grid grid-cols-1 lg:grid-cols-12 gap-8 text-neutral-700 text-sm">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-[-0.02em] text-neutral-900 font-display">VIVID MEDIA</span>
              <span className="w-2 h-2 rounded-full bg-amber-700 shadow-[0_0_8px_rgba(180,83,9,0.8)] inline-block"></span>
            </div>
            <p className="text-xs font-sans text-neutral-600 leading-relaxed max-w-sm">
              PR, branding and digital marketing agency helping brands shape messages, secure press coverage, and drive customer action in 2027.
            </p>
            <div className="text-xs font-sans text-neutral-800 font-semibold tabular-nums">
              © 2027 Vivid Media. All rights reserved.
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-neutral-900">Navigation</div>
            <ul className="space-y-2 text-xs">
              {['Home', 'What We Do', 'Challenges', 'Campaigns', 'Pricing', 'Contacts'].map((item) => (
                <li key={item}>
                  <button onClick={() => {
                    setActiveNav(item);
                    if (item === 'Contacts') {
                      const el = document.getElementById('contacts-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }} className="hover:text-amber-700 transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-neutral-900">Services</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#what-we-do" onClick={() => openActionModal("Brand Identity & PR Service")} className="hover:text-amber-700 transition-colors">Brand Identity</a></li>
              <li><a href="#what-we-do" onClick={() => openActionModal("Public Relations Service")} className="hover:text-amber-700 transition-colors">Public Relations</a></li>
              <li><a href="#what-we-do" onClick={() => openActionModal("Social Media Management")} className="hover:text-amber-700 transition-colors">Social Management</a></li>
              <li><a href="#what-we-do" onClick={() => openActionModal("Creative Production")} className="hover:text-amber-700 transition-colors">Creative Production</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-neutral-900">Contacts & Info</div>
            <div className="space-y-2 text-xs text-neutral-700">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                <span>Mail for information :- <a href="mailto:vividmedia06@gmail.com" className="text-amber-800 hover:underline">vividmedia06@gmail.com</a></span>
              </p>
              <p className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                <span className="tabular-nums">Office phone number :- 8218721980 , 7303985864</span>
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2 pt-2">
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-white border border-neutral-300 px-4 py-3 rounded-full text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 flex-1 shadow-sm"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'submitting'}
                  className="px-6 py-3 rounded-full bg-amber-700 hover:bg-amber-800 disabled:opacity-60 text-white font-semibold text-xs tracking-wider uppercase transition-colors shadow-md"
                >
                  {newsletterStatus === 'submitting' ? 'SAVING...' : 'JOIN'}
                </button>
              </div>
              {newsletterMessage && (
                <p className={`text-xs font-sans ${newsletterStatus === 'error' ? 'text-red-600' : 'text-emerald-700 font-medium'}`}>
                  {newsletterMessage}
                </p>
              )}
            </form>
          </div>
        </footer>

      </main>


      {/* ================= INTERACTIVE MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#fbf8f5] border border-neutral-300 rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative space-y-5 backdrop-blur-3xl">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-200 text-neutral-700 hover:text-neutral-950"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-8">
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-amber-700">Vivid Media Launch Brief</span>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-neutral-900 font-display mt-1">{modalTitle}</h3>
              <p className="text-xs font-sans text-neutral-600 mt-2 leading-relaxed">
                {contactForm.package ? `Selected Package: ${contactForm.package}` : "Share your contact and business details so we can tailor a launch plan for you."}
              </p>
            </div>

            {formSubmitted ? (
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                <h4 className="text-lg font-semibold tracking-[-0.02em] text-neutral-900 font-display">Launch Brief Received!</h4>
                <p className="text-xs font-sans text-neutral-600 leading-relaxed">We’ll recommend a package and outline the first campaign for your review within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Aarav Sharma" 
                      className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Phone / WhatsApp Number *</label>
                    <div className="flex gap-2">
                      <PhoneCodeSelect
                        value={contactForm.phoneCode}
                        onChange={(dialCode) => setContactForm({ ...contactForm, phoneCode: dialCode })}
                      />
                      <input 
                        type="tel" 
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="98765 43210" 
                        className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm tabular-nums text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="you@yourbrand.com" 
                      className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Business / Brand Name *</label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.companyName}
                      onChange={(e) => setContactForm({ ...contactForm, companyName: e.target.value })}
                      placeholder="e.g. After Six Café" 
                      className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Country *</label>
                    <CountrySelect
                      value={contactForm.country}
                      onChange={(country) => setContactForm({ ...contactForm, country })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Website or Instagram Handle</label>
                    <input 
                      type="text" 
                      value={contactForm.websiteOrSocial}
                      onChange={(e) => setContactForm({ ...contactForm, websiteOrSocial: e.target.value })}
                      placeholder="https://... or @yourbrand" 
                      className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">Industry / Category</label>
                  <select
                    value={contactForm.industry}
                    onChange={(e) => setContactForm({ ...contactForm, industry: e.target.value })}
                    className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm text-neutral-900 focus:outline-none focus:border-amber-700 shadow-sm"
                  >
                    <option value="">Select industry</option>
                    <option value="Food & Beverage / Café">Food & Beverage / Café</option>
                    <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
                    <option value="D2C / E-commerce">D2C / E-commerce</option>
                    <option value="Tech / SaaS">Tech / SaaS</option>
                    <option value="Beauty & Wellness">Beauty & Wellness</option>
                    <option value="Real Estate / Hospitality">Real Estate / Hospitality</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Primary Goal</label>
                    <select
                      value={contactForm.serviceInterest}
                      onChange={(e) => setContactForm({ ...contactForm, serviceInterest: e.target.value })}
                      className="w-full bg-white border border-neutral-300 px-3 py-3 rounded-2xl text-xs text-neutral-900 focus:outline-none focus:border-amber-700 shadow-sm"
                    >
                      <option value="">Select goal</option>
                      <option value="Brand Identity & PR">Brand Identity & PR</option>
                      <option value="Social Media Management">Social Management</option>
                      <option value="Creative Production">Creative Production</option>
                      <option value="Full Launch Campaign">Full Launch Campaign</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Budget / Package</label>
                    <select
                      value={contactForm.budgetRange}
                      onChange={(e) => setContactForm({ ...contactForm, budgetRange: e.target.value })}
                      className="w-full bg-white border border-neutral-300 px-3 py-3 rounded-2xl text-xs tabular-nums text-neutral-900 focus:outline-none focus:border-amber-700 shadow-sm"
                    >
                      <option value="">Select budget</option>
                      <option value="Basic - ₹15,000">Basic (₹15,000)</option>
                      <option value="Standard - ₹40,000">Standard (₹40,000)</option>
                      <option value="Premium - ₹60,000">Premium (₹60,000)</option>
                      <option value="Custom Retainer">Custom Retainer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">Launch Timeline</label>
                    <select
                      value={contactForm.targetLaunchDate}
                      onChange={(e) => setContactForm({ ...contactForm, targetLaunchDate: e.target.value })}
                      className="w-full bg-white border border-neutral-300 px-3 py-3 rounded-2xl text-xs text-neutral-900 focus:outline-none focus:border-amber-700 shadow-sm"
                    >
                      <option value="">Select timeline</option>
                      <option value="Immediately">Immediately</option>
                      <option value="Within 2 weeks">Within 2 weeks</option>
                      <option value="Next month">Next month</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">Target Audience & Campaign Details *</label>
                  <textarea 
                    rows={3}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell us about your product/service, target audience, and what you want to achieve." 
                    className="w-full bg-white border border-neutral-300 px-4 py-3 rounded-2xl text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 resize-none shadow-sm"
                  ></textarea>
                </div>
                {submitError && (
                  <p className="text-xs font-sans text-red-600">{submitError}</p>
                )}
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-700 to-orange-600 hover:opacity-95 disabled:opacity-60 text-white font-semibold text-xs tracking-wider uppercase shadow-lg shadow-amber-700/25 transition-colors"
                >
                  {isSubmitting ? 'SUBMITTING...' : 'SUBMIT LAUNCH BRIEF'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}


      {/* ================= SHOPPING BAG / PACKAGE CART DRAWER ================= */}
      {isCartOpen && (() => {
        const cartPackages = [
          { id: 'Basic - ₹15,000', name: 'Basic Package', term: '1 month · ₹15,000', price: '₹15,000' },
          { id: 'Standard - ₹40,000', name: 'Standard Campaign', term: '2 months · ₹40,000', price: '₹40,000' },
          { id: 'Premium - ₹60,000', name: 'Premium Launch with PR', term: '3 months · ₹60,000', price: '₹60,000' },
        ];
        const activePkg = cartPackages.find((p) => p.id === selectedCartPackage) || cartPackages[1];
        return (
          <div className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-md flex justify-end animate-in fade-in duration-200">
            <div className="bg-[#fbf8f5] border-l border-neutral-300 w-full max-w-md h-full p-8 flex flex-col justify-between shadow-2xl backdrop-blur-3xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-neutral-900 font-display">Selected Packages</h3>
                  <button onClick={() => setIsCartOpen(false)} className="p-2 rounded-full bg-neutral-200 text-neutral-700 hover:text-neutral-950">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {cartPackages.map((pkg) => {
                    const isSelected = pkg.id === activePkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedCartPackage(pkg.id)}
                        className={`w-full text-left p-5 rounded-2xl border flex justify-between items-center shadow-sm transition-all ${
                          isSelected
                            ? 'bg-amber-50/80 border-amber-700 ring-1 ring-amber-700/30'
                            : 'bg-white border-neutral-300 hover:border-amber-600/50'
                        }`}
                      >
                        <div>
                          <h4 className="text-sm font-semibold tracking-[-0.02em] text-neutral-900 font-display">{pkg.name}</h4>
                          <p className="text-xs font-sans tabular-nums text-neutral-500">{pkg.term}</p>
                        </div>
                        <span className={`text-xs font-sans font-semibold ${isSelected ? 'text-amber-700' : 'text-neutral-500'}`}>
                          {isSelected ? 'Selected' : 'Select'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-neutral-300 pt-6 space-y-4">
                <div className="flex justify-between text-sm font-sans font-semibold text-neutral-900">
                  <span>{activePkg.name} Fee</span>
                  <span className="tabular-nums">{activePkg.price}</span>
                </div>
                <button 
                  onClick={() => { setIsCartOpen(false); openActionModal(`Proceed with ${activePkg.name}`, activePkg.id); }}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-amber-700 to-orange-600 text-white font-bold text-xs tracking-wider uppercase shadow-xl"
                >
                  PROCEED TO LAUNCH BRIEF
                </button>
              </div>
            </div>
          </div>
        );
      })()}


      {/* ================= SEARCH DRAWER ================= */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-[#fbf8f5]/95 backdrop-blur-3xl flex flex-col p-6 lg:p-16 animate-in fade-in duration-200">
          <div className="max-w-4xl w-full mx-auto space-y-8 pt-12">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-bold">Search Vivid Media</span>
              <button onClick={() => setIsSearchOpen(false)} className="p-2 rounded-full bg-neutral-200 text-neutral-900">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-400" />
              <input 
                type="text" 
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search packages, After Six campaign, PR services..." 
                className="w-full bg-white border border-neutral-300 pl-16 pr-6 py-6 rounded-3xl text-xl text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-700 shadow-md"
              />
            </div>

            <div className="space-y-3">
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Quick Suggestions</div>
              <div className="flex flex-wrap gap-2">
                {['Basic Package (₹15k)', 'Standard Package (₹40k)', 'Premium Package (₹60k)', 'After Six Campaign', 'PR Outreach', 'Social Management'].map((tag) => (
                  <button 
                    key={tag}
                    onClick={() => { setSearchQuery(tag); }}
                    className="px-4 py-2 rounded-xl bg-white border border-neutral-300 text-xs text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors shadow-sm"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      </div>
    </>
  );
}
