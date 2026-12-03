import { useState } from 'react';
import { ArrowRight, Mail, Menu, X } from 'lucide-react';
import { SllokLogo } from './components/SllokLogo';

const CONTACT_EMAIL = 'marutisales144@gmail.com';
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  'Inquiry — SLLOK Plywood & Face Veneer'
)}`;

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
] as const;

const COLLECTIONS = [
  {
    id: 'gold',
    index: '01',
    series: 'Gold Series · IS : 303',
    name: 'SLLOK GOLD',
    grade: '303 Grade Plywood (BWR)',
    waterproofing: 'Semi-Waterproof',
    faceVeneer: 'Gurjan Face Veneer',
    warranty: '10 Years Warranty',
    description: 'Premium performance.',
    image: '/src/assets/images/collection_sllok_gold_1796191180197.jpg',
    alt: 'SLLOK GOLD 303 Grade Plywood sample showcasing warm golden wood veneer grain and dense multi-ply core layers',
    sheetImage: '/assets/aistudio/file_0000000035dc820bbd0d61214144ef6e_649dcb3f.png',
    sheetAlt: 'SLLOK GOLD plywood sheet preview',
    accent: '#D4A857',
    gradient: 'from-[#2A1F14] via-[#1B140F] to-[#15100C]',
  },
  {
    id: 'club',
    index: '02',
    series: 'Club Series · IS : 303',
    name: 'SLLOK CLUB',
    grade: '303 Grade Gurjan Plywood (BWR)',
    waterproofing: 'Semi-Waterproof',
    faceVeneer: '100% Gurjan Face Veneer',
    warranty: '10 Years Warranty',
    description: 'Strength meets elegance.',
    image: '/src/assets/images/collection_sllok_club_1796191182432.jpg',
    alt: 'SLLOK CLUB 303 Grade Gurjan Plywood sample showcasing deep reddish-brown Gurjan wood grain and uniform core layers',
    sheetImage: '/assets/aistudio/file_00000000ad688211bbb126dae4fbab18_ded929d6.png',
    sheetAlt: 'SLLOK CLUB plywood sheet preview',
    accent: '#C27A4E',
    gradient: 'from-[#2B1912] via-[#1B130F] to-[#140F0C]',
  },
  {
    id: 'platinum',
    index: '03',
    series: 'Platinum Series · IS : 710',
    name: 'SLLOK PLATINUM',
    grade: '710 Grade Marine Plywood (BWP)',
    waterproofing: 'Fully Waterproof (Boiling Water Proof)',
    faceVeneer: 'Gurjan Face Veneer',
    warranty: '10 Years Warranty',
    description: 'Premium marine-grade quality.',
    image: '/src/assets/images/collection_sllok_platinum_1796191184095.jpg',
    alt: 'SLLOK PLATINUM 710 Grade Marine Plywood sample showcasing refined hardwood veneer and tight waterproof marine core layers',
    sheetImage: '/assets/aistudio/file_0000000017e4820ba4289fa30fff191b_e4bf9c78.png',
    sheetAlt: 'SLLOK PLATINUM plywood sheet preview',
    accent: '#DDD6CA',
    gradient: 'from-[#23201C] via-[#181411] to-[#120E0C]',
  },
] as const;

type FeatureId =
  | 'long-lasting'
  | 'premium-quality'
  | 'eco-friendly'
  | 'strong-bonding'
  | 'full-core';

const FEATURES: readonly { id: FeatureId; title: string }[] = [
  { id: 'long-lasting', title: 'Long Lasting' },
  { id: 'premium-quality', title: 'Premium Quality' },
  { id: 'eco-friendly', title: 'Eco Friendly' },
  { id: 'strong-bonding', title: 'Strong Bonding' },
  { id: 'full-core', title: 'Full Core Full Panel' },
];

function FeatureIcon({ id }: { id: FeatureId }) {
  const strokeProps = {
    stroke: '#CFA65E',
    strokeWidth: 1.45,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (id) {
    case 'long-lasting':
      return (
        <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path
            d="M19 4L6.5 9.2V18.4C6.5 26.2 11.8 32.1 19 34.5C26.2 32.1 31.5 26.2 31.5 18.4V9.2L19 4Z"
            {...strokeProps}
          />
          <path d="M13.8 19.2L17.4 22.8L24.8 15.2" {...strokeProps} />
        </svg>
      );
    case 'premium-quality':
      return (
        <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path d="M10.5 7.5H27.5L33 15L19 32L5 15L10.5 7.5Z" {...strokeProps} />
          <path d="M5 15H33" {...strokeProps} />
          <path d="M19 32L13.5 15L16.5 7.5" {...strokeProps} />
          <path d="M19 32L24.5 15L21.5 7.5" {...strokeProps} />
        </svg>
      );
    case 'eco-friendly':
      return (
        <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path
            d="M30.5 7.5C19 7.5 10 13.8 9.2 26.8C19.5 27.6 29.8 21.8 30.5 7.5Z"
            {...strokeProps}
          />
          <path d="M7.5 30.5L23 15" {...strokeProps} />
          <path d="M14.5 23.5H21.2" {...strokeProps} />
          <path d="M18.8 19.2V13.2" {...strokeProps} />
        </svg>
      );
    case 'strong-bonding':
      return (
        <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path d="M15.8 22.2L22.2 15.8" {...strokeProps} />
          <path
            d="M21 24.8L17.4 28.4C14.7 31.1 10.3 31.1 7.6 28.4C4.9 25.7 4.9 21.3 7.6 18.6L11.2 15"
            {...strokeProps}
          />
          <path
            d="M17 13.2L20.6 9.6C23.3 6.9 27.7 6.9 30.4 9.6C33.1 12.3 33.1 16.7 30.4 19.4L26.8 23"
            {...strokeProps}
          />
          <circle cx="19" cy="19" r="1.5" fill="#CFA65E" />
        </svg>
      );
    case 'full-core':
      return (
        <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-hidden="true">
          <path d="M19 6.5L32.5 13.5L19 20.5L5.5 13.5L19 6.5Z" {...strokeProps} />
          <path d="M5.5 19.2L19 26.2L32.5 19.2" {...strokeProps} />
          <path d="M5.5 24.8L19 31.8L32.5 24.8" {...strokeProps} />
        </svg>
      );
  }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (selector: string) => {
    setMenuOpen(false);
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#120D0A] text-[#F5EFE6]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#120D0A]/95 backdrop-blur-md border-b border-[#CFA65E]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#top');
            }}
            aria-label="SLLOK Home"
            className="inline-flex items-center whitespace-nowrap shrink-0"
          >
            <SllokLogo size="sm" variant="dark" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#C8BEB0]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="py-1 whitespace-nowrap shrink-0 hover:text-[#F5EFE6] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide text-[#120D0A] bg-[#CFA65E] hover:bg-[#E2C182] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5EFE6] hover:text-[#CFA65E] transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden bg-[#16100C] border-t border-[#CFA65E]/15 px-5 py-4"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="py-3 text-base font-medium text-[#F5EFE6] hover:text-[#CFA65E] border-b border-[#CFA65E]/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#120D0A] bg-[#CFA65E] hover:bg-[#E2C182] rounded-sm transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="top"
          className="relative overflow-hidden bg-[#120D0A] py-14 sm:py-20 lg:py-24"
        >
          {/* Interior backdrop with dark scrim for high legibility */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="/src/assets/images/hero_luxury_interior_1796191178572.jpg"
              alt="Luxury contemporary living room interior with dark walnut wood paneling"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-45"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#120D0A]/95 via-[#120D0A]/80 to-[#120D0A]/75"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#120D0A] via-transparent to-[#120D0A]/65"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
            {/* Brand Lockup Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-7 mb-10 border-b border-[#CFA65E]/20">
              <div className="flex flex-col gap-2">
                <SllokLogo size="md" variant="dark" />
                <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#E7D5B8]/90">
                  Plywood | Face Veneer
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-sm sm:text-base text-[#F5EFE6]/90 tracking-[0.16em]">
                  Engineered for Excellence
                </p>
                <div
                  className="mt-2 h-px w-28 sm:ml-auto bg-[#CFA65E]/70"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* 2-Column Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h1 className="font-serif text-[clamp(2.4rem,4.5vw,4.2rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#F5EFE6]">
                  <span className="block">Crafting Strength.</span>
                  <span className="block mt-1">
                    Defining <span className="text-[#CFA65E]">Spaces.</span>
                  </span>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#E7D5B8] tracking-wide max-w-xl leading-relaxed">
                  Premium Plywood for Modern Living.
                </p>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToSection('#collections')}
                    className="group inline-flex items-center gap-3 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#120D0A] bg-[#CFA65E] hover:bg-[#E2C182] rounded-sm transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Our Collections</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </button>
                </div>

                <div className="mt-10 pt-6 border-t border-[#CFA65E]/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#C8BEB0]">
                  <span>SLLOK GOLD</span>
                  <span aria-hidden="true" className="text-[#CFA65E]/45">·</span>
                  <span>SLLOK CLUB</span>
                  <span aria-hidden="true" className="text-[#CFA65E]/45">·</span>
                  <span>SLLOK PLATINUM</span>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-sm overflow-hidden border border-[#CFA65E]/25 bg-[#1A130F]">
                  <img
                    src="/src/assets/images/hero_plywood_trio_1796191181111.jpg"
                    alt="Three upright SLLOK plywood sheets showcasing Gold, Club Gurjan, and Platinum natural veneers"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120D0A]/90 via-[#120D0A]/45 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-5 sm:px-6 pb-4 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold tracking-wider text-[#F5EFE6]">
                    <span>SLLOK GOLD</span>
                    <span>SLLOK CLUB</span>
                    <span>SLLOK PLATINUM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Premium Collections */}
        <section
          id="collections"
          aria-labelledby="collections-heading"
          className="py-20 sm:py-28 bg-[#120D0A] scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex items-center gap-6 mb-14">
              <div
                className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent to-[#CFA65E]/50"
                aria-hidden="true"
              />
              <div className="text-left sm:text-center">
                <p className="text-xs font-medium tracking-[0.16em] text-[#CFA65E] mb-2">
                  Plywood Collection
                </p>
                <h2
                  id="collections-heading"
                  className="font-serif text-3xl sm:text-4xl font-normal text-[#F5EFE6]"
                >
                  Our Premium Collections
                </h2>
              </div>
              <div
                className="hidden sm:block h-px flex-1 bg-gradient-to-l from-transparent to-[#CFA65E]/50"
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
              {COLLECTIONS.map((item) => (
                <article
                  key={item.id}
                  className={`group flex flex-col bg-gradient-to-b ${item.gradient} border border-[#CFA65E]/18 hover:border-[#CFA65E]/45 rounded-sm overflow-hidden transition-colors duration-200`}
                >
                  <div
                    className="h-[3px] w-full"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />

                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#16100C]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#A49786] mb-2">
                          <span style={{ color: item.accent }} className="font-semibold">
                            {item.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.series}</span>
                        </div>

                        <h3 className="font-serif text-2xl font-normal text-[#F5EFE6] tracking-wide">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-sm sm:text-base text-[#E7D5B8]">
                          {item.description}
                        </p>
                      </div>

                      {/* Styled small plywood sheet preview */}
                      <div className="shrink-0 p-1 rounded-[3px] bg-[#120D0A] border border-[#CFA65E]/30 shadow-[0_8px_20px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:-translate-y-0.5">
                        <img
                          src={item.sheetImage}
                          alt={item.sheetAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-24 w-auto object-contain block rounded-[1px]"
                        />
                      </div>
                    </div>

                    <dl className="mt-6 pt-5 border-t border-[#CFA65E]/15 space-y-3 text-sm">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs text-[#A49786] shrink-0">Grade</dt>
                        <dd className="font-medium text-[#F5EFE6] text-right">
                          {item.grade}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#CFA65E]/10">
                        <dt className="text-xs text-[#A49786] shrink-0">
                          Protection
                        </dt>
                        <dd
                          className="font-semibold text-right"
                          style={{ color: item.accent }}
                        >
                          {item.waterproofing}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#CFA65E]/10">
                        <dt className="text-xs text-[#A49786] shrink-0">
                          Face Veneer
                        </dt>
                        <dd className="font-medium text-[#F5EFE6] text-right">
                          {item.faceVeneer}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#CFA65E]/10">
                        <dt className="text-xs text-[#A49786] shrink-0">
                          Warranty
                        </dt>
                        <dd className="font-medium text-[#E7D5B8] text-right">
                          {item.warranty}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="py-20 sm:py-24 bg-[#18120E] fluted-wood-pattern border-y border-[#CFA65E]/15 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <p className="text-xs font-medium tracking-[0.16em] text-[#CFA65E] mb-2">
                Hallmarks of Craft
              </p>
              <h2
                id="features-heading"
                className="font-serif text-3xl sm:text-4xl font-normal text-[#F5EFE6]"
              >
                Engineered for Excellence
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-y border-[#CFA65E]/15 divide-y sm:divide-y-0 lg:divide-x divide-[#CFA65E]/15 bg-[#130E0B]/70">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.id}
                  className={`flex flex-col items-center justify-center text-center px-6 py-10 hover:bg-[#1E1611]/70 transition-colors duration-200 ${
                    index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="mb-4">
                    <FeatureIcon id={feature.id} />
                  </div>
                  <h3 className="text-sm sm:text-base font-medium tracking-wide text-[#F5EFE6]">
                    {feature.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section (Email Only) */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-20 sm:py-28 bg-[#120D0A] scroll-mt-16"
        >
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <div className="bg-gradient-to-b from-[#1C140F] to-[#140E0B] border border-[#CFA65E]/25 rounded-sm px-6 py-12 sm:px-14 sm:py-16 text-center">
              <div
                className="mx-auto mb-6 h-px w-16 bg-[#CFA65E]"
                aria-hidden="true"
              />

              <h2
                id="contact-heading"
                className="font-serif text-3xl sm:text-4xl font-normal text-[#F5EFE6]"
              >
                Get in Touch
              </h2>

              <p className="mt-6 text-xs tracking-[0.14em] text-[#A49786]">
                Business Email
              </p>

              <a
                href={MAILTO_HREF}
                className="mt-2 inline-block font-serif text-2xl sm:text-3xl text-[#E7D5B8] hover:text-[#CFA65E] transition-colors duration-150 break-all"
              >
                {CONTACT_EMAIL}
              </a>

              <div className="mt-8">
                <a
                  href={MAILTO_HREF}
                  className="group inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#120D0A] bg-[#CFA65E] hover:bg-[#E2C182] rounded-sm transition-colors duration-150 whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>Email Us</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-[#E7D5B8] text-[#15100C] border-t border-[#CFA65E]/50">
        <svg
          viewBox="0 0 420 140"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-0 bottom-0 h-full w-auto opacity-[0.18]"
        >
          <path
            d="M40 140C65 78 138 30 226 24C302 19 375 56 410 140"
            stroke="#4E3822"
            strokeWidth="1.5"
          />
          <path
            d="M72 140C94 88 154 49 227 44C290 40 350 70 382 140"
            stroke="#4E3822"
            strokeWidth="1.5"
          />
          <path
            d="M106 140C125 99 172 69 229 66C280 63 326 86 352 140"
            stroke="#4E3822"
            strokeWidth="1.5"
          />
          <path
            d="M142 140C158 110 190 90 231 88C268 86 300 103 320 140"
            stroke="#4E3822"
            strokeWidth="1.5"
          />
          <path
            d="M178 140C190 122 210 110 233 110C256 110 276 121 288 140"
            stroke="#4E3822"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-9">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#top');
                }}
                aria-label="Back to top — SLLOK"
                className="inline-flex items-center"
              >
                <SllokLogo variant="light" size="sm" />
              </a>

              <span
                className="hidden md:inline-block h-6 w-px bg-[#15100C]/25"
                aria-hidden="true"
              />

              <p className="text-sm sm:text-[15px] font-medium text-[#1E150F] tracking-wide">
                A Perfect Blend of Quality, Strength and Elegance.
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#3E2F23] whitespace-nowrap">
              &copy; {new Date().getFullYear()} SLLOK. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
