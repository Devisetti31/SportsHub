import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Shirt,
  Star,
  Users,
} from 'lucide-react';
import { ProductImage } from '@/src/components/common/ProductImage';
import { Tilt3DCard } from '@/src/components/common/Tilt3DCard';
import { ProductCard } from '@/src/components/product/ProductCard';
import { BRAND_CONFIG } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { TESTIMONIALS_DATA } from '@/src/data/testimonials';
import { formatINR } from '@/src/utils/currency';

type CollectionTab = 'best' | 'new' | 'teamwear' | 'equipment' | 'footwear';

const EQUIPMENT_SHOWCASE = [
  { title: 'Cricket Bats & Balls', sportSlug: 'cricket', photo: BRAND_CONFIG.generatedMedia.productCricketBat, category: 'Equipment' },
  { title: 'Footballs', sportSlug: 'football', photo: BRAND_CONFIG.generatedMedia.productMatchFootball, category: 'Equipment' },
  { title: 'Basketballs', sportSlug: 'basketball', photo: BRAND_CONFIG.generatedMedia.studioBasketballBall, category: 'Equipment' },
  { title: 'Badminton Rackets & Shuttles', sportSlug: 'badminton', photo: BRAND_CONFIG.generatedMedia.studioRacketEquipment, category: 'Equipment' },
  { title: 'Tennis Rackets & Balls', sportSlug: 'tennis', photo: BRAND_CONFIG.generatedMedia.studioTennisRacket, category: 'Equipment' },
  { title: 'Volleyballs', sportSlug: 'volleyball', photo: BRAND_CONFIG.generatedMedia.studioVolleyballBall, category: 'Equipment' },
  { title: 'Boxing Gloves', sportSlug: 'boxing', photo: BRAND_CONFIG.generatedMedia.studioBoxingGloves, category: 'Equipment' },
  { title: 'Gym Equipment', sportSlug: 'gym-fitness', photo: BRAND_CONFIG.generatedMedia.studioGymKettlebell, category: 'Equipment' },
  { title: 'Hockey Sticks', sportSlug: 'hockey', photo: '/images/products/product_1101.webp', category: 'Equipment' },
  { title: 'Protective Gear', sportSlug: '', photo: BRAND_CONFIG.generatedMedia.studioCricketHelmet, category: 'Protective Gear' },
  { title: 'Swimming Accessories', sportSlug: 'swimming', photo: '/images/products/product_1301.webp', category: 'Accessories' },
  { title: 'Cycling Accessories', sportSlug: 'cycling', photo: '/images/products/product_1601.webp', category: 'Protective Gear' },
];

export const HomePage: React.FC = () => {
  const { products, sports } = useStore();
  const [activeTab, setActiveTab] = useState<CollectionTab>('best');
  const [showAllSportsGrid, setShowAllSportsGrid] = useState(false);

  const sportCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.sportSlug] = (counts[p.sportSlug] || 0) + 1;
    });
    return counts;
  }, [products]);

  const collectionProducts = useMemo(() => {
    switch (activeTab) {
      case 'new':
        return products.filter((p) => p.isNewArrival).slice(0, 8);
      case 'teamwear':
        return products.filter((p) => p.category === 'Clothing' || p.category === 'Team Kits').slice(0, 8);
      case 'equipment':
        return products.filter((p) => p.category === 'Equipment').slice(0, 8);
      case 'footwear':
        return products.filter((p) => p.category === 'Footwear').slice(0, 8);
      case 'best':
      default:
        return products.filter((p) => p.featured).slice(0, 8);
    }
  }, [products, activeTab]);

  const floatingHeroProducts = useMemo(() => {
    const football = products.find((p) => p.visualType === 'football-ball');
    const bat = products.find((p) => p.visualType === 'cricket-bat');
    const shoe = products.find((p) => p.visualType === 'running-shoes');
    return [bat, football, shoe].filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );
  }, [products]);

  const visibleSports = showAllSportsGrid ? sports : sports.slice(0, 12);

  return (
    <div className="bg-[#FFFFFF] text-[#414141]">
      {/* C. HERO SECTION — DARK CARBON & CRIMSON 3D */}
      <section className="relative bg-[#171717] text-white overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 40%, rgba(181, 18, 43, 0.34) 0%, rgba(128, 13, 34, 0.14) 38%, rgba(23, 23, 23, 0.96) 76%)',
          }}
        />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85D75]">
                28 Sports · Apparel, Equipment &amp; Custom Jerseys
              </p>
              <h1 className="hero-display-title font-promo uppercase text-white text-balance">
                GEAR UP. PLAY HARD. <span className="text-[#D7263D]">WIN BIG.</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                Discover premium sportswear, professional equipment, and customized team jerseys designed for every athlete and every game.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <Link
                  to="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white bg-[#B5122B] hover:bg-[#800D22] rounded-[8px] shadow-[0_12px_30px_rgba(181,18,43,0.3)] transition-all whitespace-nowrap shrink-0"
                >
                  Explore Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/custom-sportswear"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white bg-[#292929] border border-[#414141] hover:border-[#B5122B] hover:bg-[#171717] rounded-[8px] transition-all whitespace-nowrap shrink-0"
                >
                  Customize Your Jersey
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 border-t border-[#292929] max-w-md">
                <div>
                  <p className="font-promo text-2xl sm:text-3xl text-white tracking-wide">28</p>
                  <p className="text-[11px] sm:text-xs text-neutral-400">Sports Covered</p>
                </div>
                <div>
                  <p className="font-promo text-2xl sm:text-3xl text-[#E85D75] tracking-wide tabular-nums">
                    {products.length}
                  </p>
                  <p className="text-[11px] sm:text-xs text-neutral-400">Catalog Products</p>
                </div>
                <div>
                  <p className="font-promo text-2xl sm:text-3xl text-white tracking-wide">INR ₹</p>
                  <p className="text-[11px] sm:text-xs text-neutral-400">Transparent Pricing</p>
                </div>
              </div>
            </div>

            {/* Right Cinematic Visual & Floating 3D Equipment Cards */}
            <div className="lg:col-span-6 space-y-4 perspective-stage">
              <Tilt3DCard intensity={6}>
                <div className="relative rounded-[22px] overflow-hidden border border-[#292929] aspect-[16/10] shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
                  <img
                    src={BRAND_CONFIG.generatedMedia.heroCampaign}
                    alt="Athletes racing in crimson and carbon sportswear"
                    width={1200}
                    height={750}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-5 sm:right-5 flex flex-col items-start sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#E85D75]">
                        Matchday Ready
                      </p>
                      <p className="text-base sm:text-lg font-bold text-white font-display uppercase leading-tight">
                        Men, Women &amp; Kids Performance Kits
                      </p>
                    </div>
                    <Link
                      to="/sports"
                      className="px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs font-bold uppercase bg-[#B5122B] hover:bg-[#800D22] text-white rounded-[8px] whitespace-nowrap shrink-0"
                    >
                      All 28 Sports
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 sm:gap-3 preserve-3d">
                {floatingHeroProducts.map((item, idx) => (
                  <Tilt3DCard
                    key={item.id}
                    intensity={10}
                    className={`w-[155px] shrink-0 snap-start sm:w-auto sm:shrink ${
                      idx === 1 ? 'animate-float-slow' : ''
                    }`}
                  >
                    <Link
                      to={`/products/${item.id}`}
                      className="group block p-2.5 sm:p-3 rounded-[14px] bg-[#292929]/95 border border-[#414141] hover:border-[#B5122B] shadow-[0_14px_35px_rgba(0,0,0,0.3)] transition-all"
                    >
                      <div className="aspect-[4/3] rounded-[8px] bg-[#F4F6F8] overflow-hidden mb-2">
                        <ProductImage
                          src={item.image}
                          alt={item.imageAlt || item.name}
                          brand={item.brand}
                          sport={item.sport}
                          specLabel={Object.values(item.specs)[0] || item.sku}
                          fit="contain"
                          priority
                          className="group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="text-[10px] font-bold uppercase text-[#E85D75] truncate">
                        {item.sport}
                      </p>
                      <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                      <p className="text-xs font-bold text-neutral-200 tabular-nums mt-0.5">
                        {formatINR(item.discountPrice ?? item.price)}
                      </p>
                    </Link>
                  </Tilt3DCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. SPORTS CATEGORY SECTION — "SHOP BY SPORT" */}
      <section className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
                Complete Multi-Sport Coverage
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#171717] font-display uppercase tracking-tight">
                SHOP BY SPORT
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setShowAllSportsGrid((v) => !v)}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] hover:border-[#B5122B] rounded-[8px] transition-colors whitespace-nowrap"
              >
                {showAllSportsGrid ? 'Show Top 12 Sports' : `Show All ${sports.length} Sports`}
              </button>
              <Link
                to="/sports"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] hover:bg-[#800D22] rounded-[8px] transition-colors whitespace-nowrap"
              >
                Sports Directory <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleSports.map((sport) => {
              const count = sportCounts[sport.slug] || 0;

              return (
                <Link
                  key={sport.slug}
                  to={`/sports/${sport.slug}`}
                  className="product-card group bg-[#FFFFFF] border border-[#E5E5E5] rounded-[14px] overflow-hidden shadow-[0_8px_24px_rgba(23,23,23,0.06)] hover:border-[#B5122B]/60 flex flex-col"
                >
                  {sport.heroPhoto ? (
                    <div className="relative aspect-[16/10] bg-[#171717] overflow-hidden">
                      <img
                        src={sport.heroPhoto}
                        alt={`${sport.name} sports equipment and athletes`}
                        width={400}
                        height={250}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="product-image w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className="relative aspect-[16/10] bg-[#171717] p-4 flex flex-col justify-between overflow-hidden"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 85% 20%, rgba(181,18,43,0.3) 0%, transparent 60%)',
                      }}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#E85D75]">
                        Sport Photography Pending
                      </span>
                      <div>
                        <span className="text-xl font-extrabold text-white font-display uppercase tracking-wide block">
                          {sport.name}
                        </span>
                        <span className="text-[11px] text-white/65 line-clamp-1">
                          {sport.subcategories.slice(0, 3).join(' · ')}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-lg font-bold text-[#171717] font-display uppercase group-hover:text-[#B5122B] transition-colors">
                        {sport.name}
                      </h3>
                      <span className="text-xs font-semibold text-[#777777] tabular-nums shrink-0">
                        {count} items
                      </span>
                    </div>
                    <p className="text-xs text-[#414141] line-clamp-2 mb-3">{sport.shortDesc}</p>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#B5122B]">
                      Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. FEATURED PRODUCTS — "FEATURED SPORTS COLLECTION" */}
      <section className="bg-[#F4F6F8] border-y border-[#E5E5E5] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
                Athlete Tested · Ready to Ship
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#171717] font-display uppercase tracking-tight">
                FEATURED SPORTS COLLECTION
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Featured sports collections"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[12px]"
            >
              {[
                { id: 'best', label: 'Best Sellers' },
                { id: 'new', label: 'New Arrivals' },
                { id: 'teamwear', label: 'Sportswear' },
                { id: 'equipment', label: 'Pro Equipment' },
                { id: 'footwear', label: 'Footwear' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id as CollectionTab)}
                  className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-[8px] transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-[#B5122B] text-white'
                      : 'text-[#414141] hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collectionProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white bg-[#171717] hover:bg-[#B5122B] rounded-[8px] transition-colors"
            >
              View All {products.length} Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* F. CUSTOMIZED SPORTSWEAR PROMOTION — PREMIUM CRIMSON SECTION */}
      <section
        className="text-white py-16 lg:py-20 relative overflow-hidden"
        style={{ background: 'var(--gradient-crimson)' }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FCE8EC]">
              Bespoke Sublimation Studio
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display uppercase leading-[0.98] text-balance">
              YOUR TEAM. YOUR COLORS. YOUR IDENTITY.
            </h2>
            <p className="text-base text-white/90 leading-relaxed max-w-xl">
              Create personalized jerseys and teamwear with custom colors, names, numbers, logos, and premium fabrics.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white/95 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FCE8EC] shrink-0" />
                <span>Live Front &amp; Back Preview</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FCE8EC] shrink-0" />
                <span>Upload Crest &amp; Sponsor Art</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FCE8EC] shrink-0" />
                <span>Multi-Player Name &amp; Size Roster</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FCE8EC] shrink-0" />
                <span>AeroMesh &amp; Interlock Fabrics</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/custom-sportswear"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#B5122B] bg-[#FFFFFF] hover:bg-[#FAF9F7] rounded-[8px] shadow-[0_14px_35px_rgba(23,23,23,0.18)] transition-all whitespace-nowrap shrink-0"
              >
                Design Your Jersey
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/team-orders"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white border border-white/40 hover:bg-white/10 rounded-[8px] transition-colors whitespace-nowrap shrink-0"
              >
                Team Quote Desk
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 perspective-stage">
            <Tilt3DCard intensity={9}>
              <div className="rounded-[22px] overflow-hidden border-2 border-white/25 shadow-[0_24px_55px_rgba(23,23,23,0.3)] aspect-[16/10] bg-[#171717]">
                <img
                  src={BRAND_CONFIG.generatedMedia.customStudio}
                  alt="Custom sublimated sports jerseys on studio forms"
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* G. SHOP BY AUDIENCE — MEN'S, WOMEN'S & KIDS' */}
      <section className="bg-[#FAF9F7] py-16 lg:py-20 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
              Engineered Cuts &amp; Sizing
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#171717] font-display uppercase">
              Shop By Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Men's Sportswear",
                desc: 'Match jerseys, compression layers, tracksuits, cleats, and training gear built for men.',
                to: '/men',
                photo: BRAND_CONFIG.generatedMedia.collectionMens,
                alt: 'Male athlete wearing crimson and charcoal performance training t-shirt and shorts',
              },
              {
                title: "Women's Sportswear",
                desc: 'High-support sports bras, studio leggings, court skorts, running & yoga essentials.',
                to: '/women',
                photo: BRAND_CONFIG.generatedMedia.collectionWomens,
                alt: 'Female athlete wearing crimson training top and charcoal performance leggings',
              },
              {
                title: "Kids' Sportswear",
                desc: 'Youth football kits, junior cricket bundles, inline skates, and academy protection.',
                to: '/kids',
                photo: BRAND_CONFIG.generatedMedia.collectionKids,
                alt: 'Junior youth athletes playing in matching crimson and white football kits',
              },
            ].map((col) => (
              <Link
                key={col.to}
                to={col.to}
                className="product-card group bg-[#FFFFFF] border border-[#E5E5E5] rounded-[14px] overflow-hidden shadow-[0_14px_35px_rgba(23,23,23,0.08)] flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#171717] overflow-hidden">
                  <img
                    src={col.photo}
                    alt={col.alt}
                    width={400}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="product-image w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-[#171717] font-display uppercase mb-2 group-hover:text-[#B5122B] transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-sm text-[#414141] leading-relaxed mb-4">{col.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B5122B]">
                    Explore Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* H. SPORTS EQUIPMENT SECTION — "EQUIPMENT THAT TAKES YOU FURTHER" */}
      <section className="bg-[#FFFFFF] py-16 lg:py-20 cv-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
                Match &amp; Training Hardware
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#171717] font-display uppercase">
                EQUIPMENT THAT TAKES YOU FURTHER
              </h2>
            </div>
            <Link
              to="/products?category=Equipment"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B5122B] hover:text-[#800D22]"
            >
              Browse All Equipment <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {EQUIPMENT_SHOWCASE.map((eq) => {
              const target = eq.sportSlug
                ? `/sports/${eq.sportSlug}`
                : `/products?category=${encodeURIComponent(eq.category)}`;
              return (
                <Link
                  key={eq.title}
                  to={target}
                  className="product-card group bg-[#FFFFFF] border border-[#E5E5E5] rounded-[14px] overflow-hidden shadow-[0_8px_24px_rgba(23,23,23,0.06)] hover:border-[#B5122B]/60 flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#FFFFFF] border-b border-[#E5E5E5]/70 p-2 overflow-hidden">
                    <ProductImage
                      src={eq.photo}
                      alt={eq.title}
                      brand={BRAND_CONFIG.name}
                      fit="contain"
                      className="product-image"
                    />
                  </div>
                  <div className="p-3 sm:p-4 flex items-center justify-between gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#171717] group-hover:text-[#B5122B] transition-colors min-w-0">
                      {eq.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#B5122B] shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. WHY CHOOSE US */}
      <section className="bg-[#F4F6F8] border-y border-[#E5E5E5] py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
              Built For Athletes &amp; Institutions
            </p>
            <h2 className="text-3xl font-bold text-[#171717] font-display uppercase">
              Why Choose {BRAND_CONFIG.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Premium Quality',
                desc: 'English willow bats, weighted cast-iron kettlebells, and tested match protection across collections.',
              },
              {
                icon: Layers,
                title: 'All Sports in One Place',
                desc: 'Dedicated clothing, footwear, protective hardware, and equipment spanning 28 sport disciplines.',
              },
              {
                icon: Shirt,
                title: 'Custom Teamwear',
                desc: 'Sublimated team jerseys with custom colors, crests, player names, and roster numbers.',
              },
              {
                icon: Award,
                title: 'Comfortable Performance Fabrics',
                desc: 'Breathable AeroMesh DryFit, UV-Shield pique, and 4-way stretch interlock options.',
              },
              {
                icon: CheckCircle2,
                title: 'Reliable Customer Support',
                desc: 'Direct sizing guidance and formatted WhatsApp or Email quotation dispatch for teams.',
              },
              {
                icon: Users,
                title: 'Products for Every Age Group',
                desc: 'Dedicated sizing and ergonomic cuts for Men, Women, and Kids & Junior athletes.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[14px] p-6 shadow-[0_8px_24px_rgba(23,23,23,0.05)]"
              >
                <div className="w-11 h-11 rounded-[10px] bg-[#FCE8EC] text-[#B5122B] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#171717] mb-1.5">{item.title}</h3>
                <p className="text-xs text-[#414141] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. PROMOTIONAL BANNER — "BUILT FOR TEAMS. MADE FOR CHAMPIONS." */}
      <section
        className="text-white py-16 relative overflow-hidden"
        style={{ background: 'var(--gradient-dark)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 20% 50%, rgba(181,18,43,0.32) 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75]">
              Schools, Colleges, Academies &amp; Corporate Leagues
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display uppercase leading-[1.0]">
              BUILT FOR TEAMS. MADE FOR CHAMPIONS.
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Submit bulk uniform and equipment enquiries in INR with custom numbering, crests, and age-group splits.
            </p>
          </div>
          <Link
            to="/team-orders"
            className="inline-flex items-center gap-2 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white bg-[#B5122B] hover:bg-[#800D22] rounded-[8px] shadow-[0_12px_30px_rgba(181,18,43,0.35)] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            Explore Teamwear
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* K. TESTIMONIALS */}
      <section className="bg-[#FAF9F7] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B5122B] mb-1">
              Academy &amp; Club Feedback
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#171717] font-display uppercase">
              Trusted By Athletes &amp; Coaches
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS_DATA.map((t) => (
              <article
                key={t.id}
                className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[14px] p-6 shadow-[0_8px_24px_rgba(23,23,23,0.06)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B5122B]">
                      {t.sport}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#171717] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#E5A12A] text-[#E5A12A]" />
                      {t.rating}.0
                    </span>
                  </div>
                  <p className="text-sm text-[#414141] leading-relaxed mb-4">“{t.quote}”</p>
                </div>
                <div className="pt-3 border-t border-[#E5E5E5]">
                  <p className="text-xs font-bold text-[#171717]">{t.outcome}</p>
                  <p className="text-xs text-[#777777] mt-1">
                    {t.name} · {t.role}, {t.organization}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
