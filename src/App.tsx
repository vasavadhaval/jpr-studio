import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  X,
} from 'lucide-react';
import { BillingSection } from './components/BillingSection';
import { PortfolioArtwork } from './components/PortfolioArtwork';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { DEFAULT_SITE_CONTENT, formatINR } from './data/defaultStudioData';
import { CatalogItem, PortfolioItem, StudioPackage } from './types/studio';

type CatalogFilter = 'All' | 'Frames' | 'Packages & Prints';
type PortfolioFilter =
  | 'All'
  | 'Wedding Stories'
  | 'Candid Moments'
  | 'Cinematic Films'
  | 'Frames & Prints';

export default function App() {
  const { profile, services, portfolio, packages, testimonials, catalog } = DEFAULT_SITE_CONTENT;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('All');
  const [prefilledBillItem, setPrefilledBillItem] = useState<{
    item: CatalogItem;
    timestamp: number;
  } | null>(null);

  // Booking inquiry form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryService, setInquiryService] = useState('Gold');
  const [inquiryDate, setInquiryDate] = useState('');
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [inquiryStatus, setInquiryStatus] = useState('');

  const filteredPortfolio = useMemo(() => {
    if (portfolioFilter === 'All') return portfolio;
    return portfolio.filter((item) => item.category === portfolioFilter);
  }, [portfolio, portfolioFilter]);

  const filteredCatalog = useMemo(() => {
    if (catalogFilter === 'All') return catalog;
    if (catalogFilter === 'Frames') {
      return catalog.filter((item) => item.category === 'Frames');
    }
    return catalog.filter(
      (item) => item.category === 'Packages' || item.category === 'Prints'
    );
  }, [catalog, catalogFilter]);

  const handleCatalogAddToBill = (item: CatalogItem) => {
    setPrefilledBillItem({ item, timestamp: Date.now() });
    const billingEl = document.getElementById('billing');
    billingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePackageAddToBill = (pkg: StudioPackage) => {
    handleCatalogAddToBill({
      id: pkg.id,
      name: `${pkg.name} Package`,
      price: pkg.price,
      category: 'Packages',
    });
  };

  const handleSendBookingInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) {
      setInquiryStatus('Please enter your name and phone number.');
      return;
    }

    const lines = [
      `Hello JPR Studio, I would like to inquire about a booking:`,
      `• Name: ${inquiryName.trim()}`,
      `• Phone: ${inquiryPhone.trim()}`,
      `• Service / Package: ${inquiryService}`,
      inquiryDate ? `• Event Date: ${inquiryDate}` : null,
      inquiryNotes.trim() ? `• Details: ${inquiryNotes.trim()}` : null,
    ]
      .filter((x) => x !== null)
      .join('\n');

    const url = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(lines)}`;
    setInquiryStatus('Opening WhatsApp with your booking details...');
    window.location.assign(url);
  };

  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#packages', label: 'Packages' },
    { href: '#catalog', label: 'Catalog' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#141413]">
      {/* Top Navigation Bar — Clean 3-Zone Contract */}
      <header className="no-print sticky top-0 z-40 bg-[#121211]/95 backdrop-blur-md text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-[0.14em] text-[#C99A43] whitespace-nowrap shrink-0"
          >
            {profile.brandFirst} <span className="text-white">{profile.brandSecond}</span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-300"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C99A43] text-[#121211] text-xs sm:text-sm font-semibold hover:bg-[#d6a954] transition-colors whitespace-nowrap shrink-0"
            >
              Book a Shoot
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-stone-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-white/10 bg-[#121211] px-6 py-4 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-stone-200 hover:text-[#C99A43] border-b border-white/5 last:border-none"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Split-Screen Editorial Hero */}
        <section className="no-print bg-[#121211] text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-12 lg:pt-20 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Typographic Column */}
              <div className="lg:col-span-7 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C99A43] mb-5">
                    {profile.locationLabel}
                  </p>
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tight text-white text-balance">
                    {profile.heroHeadlinePrefix}{' '}
                    <span className="text-[#C99A43] italic font-medium">
                      {profile.heroHeadlineAccent}
                    </span>
                  </h1>
                  <p className="mt-6 text-base sm:text-lg text-stone-300 leading-relaxed max-w-xl">
                    {profile.heroDescription}
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C99A43] text-[#121211] text-sm font-semibold hover:bg-[#d6a954] transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Portfolio
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#billing"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                  >
                    Estimate & Billing
                  </a>
                </div>
              </div>

              {/* Right Matching-Height Hero Photography Showcase */}
              <div className="lg:col-span-5">
                <div className="group relative h-full min-h-[320px] lg:min-h-[410px] rounded-xl overflow-hidden border border-white/15 bg-[#1B1916]">
                  <PortfolioArtwork
                    kind="wedding"
                    title={profile.heroImageCaption}
                    imageUrl={profile.heroImageUrl}
                    className="h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                    <div className="text-xs text-[#E3B96A] tracking-wide">
                      Featured Wedding · South Gujarat
                    </div>
                    <div className="font-display text-xl font-semibold text-white mt-0.5">
                      {profile.heroImageCaption}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Studio Highlights Strip */}
            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <div className="font-mono text-xl sm:text-2xl font-semibold text-[#C99A43] tabular-nums">
                  450+
                </div>
                <div className="text-sm font-medium text-white mt-1">Weddings Captured</div>
                <div className="text-xs text-stone-400 mt-0.5">
                  Across Dediapada, Rajpipla & Bharuch
                </div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-semibold text-[#C99A43] tabular-nums">
                  7 Sizes
                </div>
                <div className="text-sm font-medium text-white mt-1">Custom Photo Frames</div>
                <div className="text-xs text-stone-400 mt-0.5">
                  6×8 to 20×30 ready-to-hang framing
                </div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-semibold text-[#C99A43] tabular-nums">
                  4K UHD
                </div>
                <div className="text-sm font-medium text-white mt-1">Cinematic Films</div>
                <div className="text-xs text-stone-400 mt-0.5">
                  Gimbal storytelling & teaser reels
                </div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-semibold text-[#C99A43] tabular-nums">
                  Same-Day
                </div>
                <div className="text-sm font-medium text-white mt-1">Studio Print Desk</div>
                <div className="text-xs text-stone-400 mt-0.5">
                  ID photos, cards & LED gift frames
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Ribbon Divider */}
        <div
          aria-hidden="true"
          className="no-print overflow-hidden bg-[#181816] border-b border-white/10 py-3"
        >
          <div className="flex w-max animate-marquee whitespace-nowrap text-xs tracking-[0.22em] text-stone-400 uppercase">
            <span className="px-6">
              wedding films · candid photography · pre-wedding cinema · custom framing · led prints · invitation cards · dediapada studio
            </span>
            <span className="px-6">
              wedding films · candid photography · pre-wedding cinema · custom framing · led prints · invitation cards · dediapada studio
            </span>
          </div>
        </div>

        {/* Services Section */}
        <section id="services" className="no-print py-20 lg:py-24 bg-[#FAFAF9]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#9A6F21] mb-2">
                  Studio Disciplines
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
                  Our Services
                </h2>
              </div>
              <p className="text-sm sm:text-base text-stone-600 max-w-md">
                Photography, cinematography, and print finishing crafted in-house for weddings, portraits, and everyday milestones.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="bg-white border border-[#E6E2D8] rounded-xl p-6 flex flex-col justify-between transition-colors hover:border-[#C99A43]/70"
                >
                  <div>
                    <div className="font-mono text-xs font-medium text-[#9A6F21] mb-3">
                      {service.number}.
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#141413]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-stone-200/80 text-xs text-stone-500">
                    {service.deliverable}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Work / Bento Portfolio */}
        <section
          id="portfolio"
          className="no-print py-20 lg:py-24 bg-[#F3F1EC] border-y border-[#E5E0D5]"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#9A6F21] mb-2">
                  Recent Commissions
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
                  Selected Work
                </h2>
              </div>

              {/* Interactive Portfolio Category Filter */}
              <div
                role="group"
                aria-label="Filter portfolio works"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/80 rounded-lg self-start lg:self-auto"
              >
                {(
                  [
                    'All',
                    'Wedding Stories',
                    'Candid Moments',
                    'Cinematic Films',
                    'Frames & Prints',
                  ] as PortfolioFilter[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPortfolioFilter(tab)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      portfolioFilter === tab
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-stone-600 hover:text-[#141413]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
              {filteredPortfolio.map((item, idx) => {
                const spanClasses =
                  filteredPortfolio.length === 1
                    ? 'lg:col-span-12 min-h-[380px] lg:min-h-[460px]'
                    : idx === 0
                    ? 'lg:col-span-6 lg:row-span-2 min-h-[320px] lg:min-h-[460px]'
                    : idx === 1
                    ? 'lg:col-span-6 min-h-[225px]'
                    : 'lg:col-span-3 min-h-[215px]';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className={`group relative text-left rounded-2xl overflow-hidden border border-[#DED8CA] bg-[#1A1815] focus-visible:outline-2 focus-visible:outline-[#C99A43] cursor-pointer ${spanClasses}`}
                  >
                    <PortfolioArtwork
                      kind={item.artworkKind}
                      title={item.title}
                      imageUrl={item.imageUrl}
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-5 sm:p-6">
                      <div className="text-xs text-[#E3B96A] mb-1">
                        {item.category} · {item.location}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-semibold text-white">
                          {item.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-white/75 group-hover:text-[#C99A43] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Wedding & Session Packages */}
        <section id="packages" className="no-print py-20 lg:py-24 bg-[#FAFAF9]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#9A6F21] mb-2">
                  Transparent Studio Rates
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
                  Wedding & Shoot Packages
                </h2>
              </div>
              <p className="text-sm sm:text-base text-stone-600 max-w-md">
                Thoughtfully structured collections for intimate ceremonies, multi-day weddings, and outdoor pre-wedding films.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between bg-white transition-colors ${
                    pkg.featured
                      ? 'border-2 border-[#C99A43]'
                      : 'border border-[#E6E2D8]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium text-[#9A6F21] mb-2">
                      {pkg.featured ? 'Most Requested Collection' : 'Studio Collection'}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-stone-600 mt-1.5">{pkg.subtitle}</p>

                    <div className="mt-5 pb-5 border-b border-stone-200 flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl font-semibold text-[#141413] tabular-nums">
                        ₹{formatINR(pkg.price)}
                      </span>
                      <span className="text-xs text-stone-500">onwards</span>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm text-stone-700">
                      {pkg.deliverables.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#9A6F21] mt-0.5 shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handlePackageAddToBill(pkg)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        pkg.featured
                          ? 'bg-[#C99A43] text-[#141413] hover:bg-[#d6a954]'
                          : 'bg-[#141413] text-white hover:bg-stone-800'
                      }`}
                    >
                      Add to Estimate
                    </button>
                    <a
                      href="#contact"
                      onClick={() => setInquiryService(pkg.name)}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm font-medium text-[#141413] hover:bg-stone-100 transition-colors whitespace-nowrap"
                    >
                      Inquire
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Client Testimonials — Adjacent to Portfolio & Packages */}
            <div className="mt-16 pt-14 border-t border-[#E6E2D8]">
              <p className="text-xs font-medium tracking-wide text-[#9A6F21] mb-2">
                Client Words
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] mb-8">
                Trusted by Families Across South Gujarat
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((t) => (
                  <blockquote
                    key={t.id}
                    className="bg-white border border-[#E6E2D8] rounded-xl p-6 flex flex-col justify-between"
                  >
                    <p className="text-sm text-stone-700 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-5 pt-4 border-t border-stone-200/80">
                      <div className="text-sm font-semibold text-[#141413]">{t.clientName}</div>
                      <div className="text-xs text-stone-500 mt-0.5">{t.eventAndLocation}</div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Studio Catalog Section */}
        <section id="catalog" className="no-print py-20 lg:py-24 bg-[#FAFAF9] border-t border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#9A6F21] mb-2">
                  Framing & Print Rate Card (₹)
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
                  Studio Catalog
                </h2>
                <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-xl">
                  Ready-to-order photo frame sizes, LED displays, express passport prints, and wedding collections.
                </p>
              </div>

              {/* Interactive Segmented Category Filter */}
              <div
                role="group"
                aria-label="Filter catalog items"
                className="inline-flex items-center gap-1 p-1 bg-stone-200/75 rounded-lg self-start md:self-auto"
              >
                {(['All', 'Frames', 'Packages & Prints'] as CatalogFilter[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCatalogFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      catalogFilter === tab
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-stone-600 hover:text-[#141413]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredCatalog.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E6E2D8] rounded-xl p-5 flex flex-col justify-between transition-colors hover:border-[#C99A43]/70"
                >
                  <div>
                    <div className="text-xs text-stone-500 mb-1.5">
                      {item.category}
                      {item.subtitle ? ` · ${item.subtitle}` : ''}
                    </div>
                    <h3 className="text-base font-semibold text-[#141413]">{item.name}</h3>
                    <div className="mt-3 font-mono text-xl font-semibold text-[#9A6F21] tabular-nums">
                      ₹{formatINR(item.price)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCatalogAddToBill(item)}
                    className="mt-5 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 bg-[#FAFAF9] text-xs font-semibold text-[#141413] hover:bg-[#C99A43] hover:border-[#C99A43] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Estimate
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Billing & Invoice Generator Section */}
        <BillingSection
          profile={profile}
          catalog={catalog}
          prefilledItemRequest={prefilledBillItem}
        />

        {/* Visit & Book a Session Section */}
        <section id="contact" className="no-print py-20 lg:py-24 bg-[#FAFAF9] border-t border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Studio Info Card */}
              <div className="lg:col-span-5 bg-[#121211] text-white rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#C99A43] mb-2">
                    Visit JPR Studio
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                    Book a Shoot or Order Prints
                  </h2>
                  <p className="text-sm text-stone-300 mt-3 leading-relaxed">
                    Walk in for express ID photos, custom framing samples, or sit down with our team to plan your wedding film.
                  </p>

                  <div className="mt-8 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#C99A43] mt-1 shrink-0" />
                      <span className="text-stone-200">{profile.address}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#C99A43] mt-1 shrink-0" />
                      <span className="text-stone-200">{profile.hours}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#C99A43] shrink-0" />
                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono">
                        <a
                          href={`tel:${profile.phonePrimary}`}
                          className="text-white hover:text-[#C99A43] transition-colors"
                        >
                          {profile.phonePrimary}
                        </a>
                        <a
                          href={`tel:${profile.phoneSecondary}`}
                          className="text-white hover:text-[#C99A43] transition-colors"
                        >
                          {profile.phoneSecondary}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${profile.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C99A43] text-[#121211] text-sm font-semibold hover:bg-[#d6a954] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Studio
                  </a>
                  <a
                    href={`tel:${profile.phonePrimary}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now
                  </a>
                </div>
              </div>

              {/* Direct WhatsApp Booking Form */}
              <form
                onSubmit={handleSendBookingInquiry}
                className="lg:col-span-7 bg-white border border-[#E6E2D8] rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                    Request Date Availability
                  </h3>
                  <p className="text-sm text-stone-600 mt-1">
                    Share your event details below and connect directly with our booking desk on WhatsApp.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                    <div>
                      <label htmlFor="inq-name" className="block text-xs font-medium text-stone-600 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        placeholder="Full name"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-phone" className="block text-xs font-medium text-stone-600 mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        placeholder="10-digit WhatsApp number"
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm font-mono border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-service" className="block text-xs font-medium text-stone-600 mb-1.5">
                        Service or Package
                      </label>
                      <select
                        id="inq-service"
                        value={inquiryService}
                        onChange={(e) => setInquiryService(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                      >
                        <option value="Silver">Silver Package (₹50,000)</option>
                        <option value="Gold">Gold Package (₹70,000)</option>
                        <option value="Platinum">Platinum Package (₹1,00,000)</option>
                        <option value="Custom Photo Framing & LED Print">Custom Photo Framing & LED Print</option>
                        <option value="Cards & Express ID Photos">Cards & Express ID Photos</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="inq-date" className="block text-xs font-medium text-stone-600 mb-1.5">
                        Preferred Event Date
                      </label>
                      <div className="relative">
                        <input
                          id="inq-date"
                          type="date"
                          value={inquiryDate}
                          onChange={(e) => setInquiryDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm font-mono border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="inq-notes" className="block text-xs font-medium text-stone-600 mb-1.5">
                        Event Venue or Notes
                      </label>
                      <textarea
                        id="inq-notes"
                        rows={3}
                        placeholder="Share venue city, number of days, or custom framing sizes..."
                        value={inquiryNotes}
                        onChange={(e) => setInquiryNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#C99A43] text-[#121211] text-sm font-semibold hover:bg-[#d6a954] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    Send Inquiry on WhatsApp
                  </button>
                  {inquiryStatus && (
                    <p aria-live="polite" className="text-xs font-medium text-[#8C6318]">
                      {inquiryStatus}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="no-print bg-[#121211] text-stone-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-display text-xl font-bold tracking-[0.14em] text-[#C99A43]">
              {profile.brandFirst} <span className="text-white">{profile.brandSecond}</span>
            </div>
            <p className="text-xs text-stone-400 mt-1">{profile.footerTagline}</p>
          </div>
          <div className="text-xs text-stone-400">
            © {new Date().getFullYear()} {profile.brandFirst} {profile.brandSecond} · Dediapada, Gujarat
          </div>
        </div>
      </footer>

      {/* Portfolio Fullscreen Lightbox */}
      <PortfolioLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
