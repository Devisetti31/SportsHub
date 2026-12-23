import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '@/src/config/brand';
import { ProductImage } from '@/src/components/common/ProductImage';
import { useStore } from '@/src/context/StoreContext';
import { PRIMARY_NAV_LINKS, SECONDARY_NAV_LINKS } from '@/src/data/navigation';
import { formatINR } from '@/src/utils/currency';

const ANNOUNCEMENTS = [
  'Premium Sportswear for Every Athlete · Across 28 Sports',
  'Custom Team Jerseys Available — Design Live in Studio',
  'Sports Equipment for Every Game · Bulk Team Orders Welcome',
  'Gear Up. Play Hard. Win Big.',
];

export const Navbar: React.FC = () => {
  const { sports, products, cartItemCount, wishlistIds, openCartDrawer } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tickerIdx, setTickerIdx] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        matchedSports: sports.slice(0, 4),
        matchedProducts: products.filter((p) => p.featured).slice(0, 4),
      };
    }
    const matchedSports = sports
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.subcategories.some((sub) => sub.toLowerCase().includes(q))
      )
      .slice(0, 4);
    const matchedProducts = products
      .filter((p) => {
        const hay = `${p.name} ${p.sport} ${p.brand} ${p.category} ${p.subcategory} ${p.sku}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);

    return { matchedSports, matchedProducts };
  }, [searchQuery, sports, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Slim Crimson Announcement Strip */}
      <div className="bg-[#B5122B] text-white text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase h-8 px-2.5 sm:px-4 flex items-center justify-center overflow-hidden">
        <span key={tickerIdx} className="truncate animate-fade-up text-center">
          {ANNOUNCEMENTS[tickerIdx]}
        </span>
      </div>

      {/* White Sticky Header */}
      <header className="bg-[#FFFFFF] text-[#171717] border-b border-[#E5E5E5] shadow-[0_8px_24px_rgba(23,23,23,0.07)]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Brand Logo & Wordmark */}
          <Link
            to="/"
            onClick={() => {
              setMegaMenuOpen(false);
              setSearchOpen(false);
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 sm:gap-2.5 text-base sm:text-xl font-bold tracking-wider text-[#171717] font-display uppercase whitespace-nowrap shrink-0"
          >
            <span className="inline-flex w-7 h-7 sm:w-8 sm:h-8 rounded-[8px] bg-[#B5122B] items-center justify-center shrink-0">
              <span className="w-2 h-3.5 sm:w-2.5 sm:h-4 bg-white -skew-x-12 inline-block" />
            </span>
            <span>{BRAND_CONFIG.name}</span>
          </Link>

          {/* Center: Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[12px] font-semibold tracking-wider uppercase text-[#414141]"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const isSports = item.to === '/sports';
              if (isSports) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setMegaMenuOpen(true)}
                    onMouseLeave={() => setMegaMenuOpen(false)}
                  >
                    <NavLink
                      to={item.to}
                      onClick={() => setMegaMenuOpen(false)}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'border-[#B5122B] text-[#B5122B]'
                            : 'border-transparent hover:text-[#800D22] hover:border-[#B5122B]/50'
                        }`
                      }
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </NavLink>

                    {/* Sports Mega Menu Dropdown */}
                    {megaMenuOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[780px] max-w-[calc(100vw-2rem)] z-50">
                        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[14px] shadow-[0_24px_55px_rgba(23,23,23,0.16)] p-6">
                          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5]">
                            <span className="text-xs font-bold tracking-widest text-[#B5122B]">
                              ALL 28 SPORT DISCIPLINES
                            </span>
                            <Link
                              to="/sports"
                              onClick={() => setMegaMenuOpen(false)}
                              className="text-xs font-bold text-[#171717] hover:text-[#B5122B] inline-flex items-center gap-1"
                            >
                              View Full Sports Directory <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-4 gap-2">
                            {sports.map((sport) => (
                              <Link
                                key={sport.slug}
                                to={`/sports/${sport.slug}`}
                                onClick={() => setMegaMenuOpen(false)}
                                className="px-2.5 py-2 rounded-[8px] text-xs font-medium text-[#414141] hover:bg-[#FCE8EC] hover:text-[#800D22] transition-colors truncate"
                              >
                                {sport.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-[#B5122B] text-[#B5122B]'
                        : 'border-transparent hover:text-[#800D22] hover:border-[#B5122B]/50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Search, Wishlist, Cart */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                setMobileMenuOpen(false);
              }}
              aria-label="Toggle product search"
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-[8px] flex items-center justify-center transition-colors ${
                searchOpen
                  ? 'bg-[#FCE8EC] text-[#B5122B]'
                  : 'text-[#171717] hover:bg-[#F4F6F8] hover:text-[#B5122B]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistIds.length})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-[8px] flex items-center justify-center text-[#171717] hover:bg-[#F4F6F8] hover:text-[#B5122B] transition-colors"
            >
              <Heart className="w-4 h-4" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#B5122B] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Shopping bag (${cartItemCount})`}
              className="relative inline-flex items-center gap-1 sm:gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-[8px] bg-[#B5122B] text-white text-xs font-bold hover:bg-[#800D22] transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_16px_rgba(181,18,43,0.22)]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">{cartItemCount}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((v) => !v);
                setSearchOpen(false);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-[8px] flex items-center justify-center text-[#171717] hover:bg-[#F4F6F8] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Interactive Live Search Overlay & Suggestions Dropdown */}
        {searchOpen && (
          <div className="border-t border-[#E5E5E5] bg-[#FAF9F7] px-3 sm:px-6 lg:px-8 py-4 sm:py-5 shadow-[0_24px_55px_rgba(23,23,23,0.12)] max-h-[calc(100dvh-6rem)] overflow-y-auto">
            <div className="max-w-4xl mx-auto space-y-4">
              <form onSubmit={handleSearchSubmit} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                <div className="relative flex-1 min-w-0 w-full sm:w-auto">
                  <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search cricket bats, football boots, custom jerseys, kettlebells..."
                    autoFocus
                    className="w-full h-11 pl-10 pr-10 text-sm bg-white border border-[#E5E5E5] rounded-[8px] text-[#171717] placeholder:text-[#777777] focus:outline-none focus:border-[#B5122B]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search text"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#B5122B]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="flex-1 sm:flex-initial px-4 sm:px-5 h-10 sm:h-11 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-[8px] hover:bg-[#800D22] transition-colors whitespace-nowrap shrink-0"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="h-10 sm:h-11 px-3 text-xs font-semibold text-[#414141] hover:text-[#171717] border border-[#E5E5E5] sm:border-0 rounded-[8px] bg-white sm:bg-transparent"
                >
                  Close
                </button>
              </form>

              {/* Category Matches */}
              {searchResults.matchedSports.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#777777]">
                    Sports:
                  </span>
                  {searchResults.matchedSports.map((sp) => (
                    <Link
                      key={sp.slug}
                      to={`/sports/${sp.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="px-3 py-1.5 rounded-[8px] bg-white border border-[#E5E5E5] font-semibold text-[#171717] hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
                    >
                      {sp.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Live Product Suggestions */}
              {searchResults.matchedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {searchResults.matchedProducts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/products/${p.id}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2.5 bg-white border border-[#E5E5E5] rounded-[10px] hover:border-[#B5122B] transition-colors"
                    >
                      <div className="w-14 h-12 rounded-[6px] bg-[#F4F6F8] overflow-hidden shrink-0">
                        <ProductImage
                          src={p.image}
                          alt={p.imageAlt || p.name}
                          brand={p.brand}
                          fit="contain"
                          compact
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase text-[#B5122B] truncate">
                          {p.sport} · {p.category}
                        </p>
                        <p className="text-xs font-semibold text-[#171717] truncate">
                          {p.name}
                        </p>
                        <p className="text-xs font-bold text-[#171717] tabular-nums">
                          {formatINR(p.discountPrice ?? p.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-[#E5E5E5] rounded-[10px] p-5 text-center">
                  <p className="text-sm font-semibold text-[#171717]">
                    No products matched &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="text-xs text-[#777777] mt-1">
                    Try searching a sport name (Cricket, Football, Yoga) or clear your search.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#E5E5E5] bg-[#FFFFFF] px-3 sm:px-4 py-4 space-y-4 max-h-[calc(100dvh-6rem)] overflow-y-auto shadow-[0_18px_40px_rgba(23,23,23,0.12)]">
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-2">
              {PRIMARY_NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] flex items-center px-3 py-2.5 text-xs font-bold uppercase tracking-wide text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-[8px] hover:border-[#B5122B] hover:text-[#B5122B]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SECONDARY_NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[40px] flex items-center px-3 py-2 text-xs font-semibold text-[#414141] hover:text-[#B5122B]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
