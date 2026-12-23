import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG, buildMailtoUrl, buildMapsUrl, buildTelUrl } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';

export const Footer: React.FC = () => {
  const { sports, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Newsletter Demo Recorded', 'Static demo: no external newsletter API connected.');
  };

  return (
    <footer className="bg-[#171717] text-neutral-300 border-t border-[#292929]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Contact */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-2xl font-bold tracking-wider text-white font-display uppercase"
            >
              <span className="inline-flex w-7 h-7 rounded-[8px] bg-[#B5122B] items-center justify-center">
                <span className="w-2 h-3.5 bg-white -skew-x-12 inline-block" />
              </span>
              {BRAND_CONFIG.name}
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Multi-sport athletic apparel, bespoke team uniforms, footwear, and tournament-grade hardware for clubs, schools, academies, and athletes.
            </p>
            <div className="space-y-2 text-xs text-neutral-400 pt-1">
              <a
                href={buildMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open hub location in Google Maps"
                className="flex items-start gap-2 rounded-md py-1 -mx-1.5 px-1.5 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D]"
              >
                <MapPin className="w-4 h-4 text-[#D7263D] shrink-0 mt-0.5" />
                <span className="min-w-0 break-words">
                  {BRAND_CONFIG.addressLine1}, {BRAND_CONFIG.addressLine2}
                </span>
              </a>
              <a
                href={buildTelUrl()}
                aria-label={`Call ${BRAND_CONFIG.phone}`}
                className="flex items-center gap-2 rounded-md py-1 -mx-1.5 px-1.5 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D]"
              >
                <Phone className="w-4 h-4 text-[#D7263D] shrink-0" />
                <span className="min-w-0">{BRAND_CONFIG.phone}</span>
              </a>
              <a
                href={buildMailtoUrl()}
                aria-label={`Email ${BRAND_CONFIG.email}`}
                className="flex items-center gap-2 rounded-md py-1 -mx-1.5 px-1.5 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7263D]"
              >
                <Mail className="w-4 h-4 text-[#D7263D] shrink-0" />
                <span className="min-w-0 break-all">{BRAND_CONFIG.email}</span>
              </a>
            </div>
          </div>

          {/* Sports Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Sports Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {sports.slice(0, 12).map((sport) => (
                <li key={sport.slug}>
                  <Link
                    to={`/sports/${sport.slug}`}
                    className="text-neutral-400 hover:text-[#E85D75] transition-colors"
                  >
                    {sport.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop & Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Shop &amp; Customer Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/men" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  Men’s Sportswear
                </Link>
              </li>
              <li>
                <Link to="/women" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  Women’s Sportswear
                </Link>
              </li>
              <li>
                <Link to="/kids" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  Kids’ Sportswear
                </Link>
              </li>
              <li>
                <Link to="/custom-sportswear" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  Customized Jerseys
                </Link>
              </li>
              <li>
                <Link to="/team-orders" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  Bulk &amp; Team Orders
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  About {BRAND_CONFIG.name}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  FAQ &amp; Policies
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-neutral-400 hover:text-[#E85D75] transition-colors">
                  Local Admin Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Season Drops &amp; Releases
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Receive updates on new match collections and team kit production windows.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-10 px-3 text-sm bg-[#292929] border border-[#414141] rounded-[8px] text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#B5122B]"
              />
              <button
                type="submit"
                className="w-full h-10 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-[8px] hover:bg-[#800D22] transition-colors"
              >
                {subscribed ? 'Saved Locally (Demo)' : 'Subscribe'}
              </button>
            </form>
            <p className="text-[11px] text-neutral-500 leading-normal">
              Static frontend site: newsletter signups are simulated locally without external email server dispatch.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#292929] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved. Prices in INR (₹).
          </p>
          <p>{BRAND_CONFIG.localStorageNotice}</p>
        </div>
      </div>
    </footer>
  );
};
