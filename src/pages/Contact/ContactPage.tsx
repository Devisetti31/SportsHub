import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import {
  BRAND_CONFIG,
  buildMailtoUrl,
  buildMapsUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const formattedMessage = [
    `SPORTS HUB - General Contact Enquiry`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Message: ${message}`,
  ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Enquiry Message Prepared', 'Use WhatsApp or Email below to send directly.');
  };

  return (
    <div className="bg-[#FAF9F7] min-h-screen">
      <div className="relative bg-[#171717] text-white border-b border-[#B5122B]/40 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(181, 18, 43, 0.25) 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-1">
            Customer Support &amp; Team Desk
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display uppercase">
            Contact {BRAND_CONFIG.name}
          </h1>
          <p className="text-sm sm:text-base text-[#E5E5E5]/85 mt-2 max-w-2xl">
            Reach out for sizing assistance, custom uniform consultations, or bulk equipment quotations. Business details below can be configured in{' '}
            <code className="font-mono text-xs text-[#E85D75]">src/config/brand.ts</code>.
          </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Business Info & Map */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 min-w-0">
            <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-6 space-y-5 shadow-[0_8px_28px_rgba(23,23,23,0.05)]">
              <h2 className="text-xl font-bold text-[#171717] font-display uppercase">
                Storefront Details (Configurable)
              </h2>

              <div className="space-y-3 text-sm text-[#171717]">
                <a
                  href={buildMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open hub location in Google Maps"
                  className="group flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-[#FAF9F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5122B]"
                >
                  <MapPin className="w-5 h-5 text-[#B5122B] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-bold text-[#171717] group-hover:text-[#B5122B] transition-colors">
                      Business Location
                    </p>
                    <p className="text-[#414141]">{BRAND_CONFIG.addressLine1}</p>
                    <p className="text-[#414141]">{BRAND_CONFIG.addressLine2}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#777777] group-hover:text-[#B5122B] shrink-0 mt-1 transition-colors" />
                </a>

                <a
                  href={buildTelUrl()}
                  aria-label={`Call ${BRAND_CONFIG.whatsappDisplay}`}
                  className="group flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-[#FAF9F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5122B]"
                >
                  <Phone className="w-5 h-5 text-[#B5122B] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-bold text-[#171717] group-hover:text-[#B5122B] transition-colors">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="text-[#414141]">{BRAND_CONFIG.whatsappDisplay}</p>
                  </div>
                </a>

                <a
                  href={buildMailtoUrl()}
                  aria-label={`Email ${BRAND_CONFIG.email}`}
                  className="group flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-[#FAF9F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5122B]"
                >
                  <Mail className="w-5 h-5 text-[#B5122B] shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[#171717] group-hover:text-[#B5122B] transition-colors">
                      Email
                    </p>
                    <p className="text-[#414141] break-all">{BRAND_CONFIG.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 pt-1">
                  <Clock className="w-5 h-5 text-[#B5122B] shrink-0 mt-0.5" />
                  <div className="w-full">
                    <p className="font-bold text-[#171717] mb-1">Business Hours</p>
                    <div className="space-y-1 text-xs text-[#414141]">
                      {BRAND_CONFIG.businessHours.map((h) => (
                        <div key={h.day} className="flex justify-between">
                          <span>{h.day}</span>
                          <span className="font-semibold text-[#171717] tabular-nums">{h.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E5E5E5] flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(`Hello ${BRAND_CONFIG.name}, I would like to enquire about sportswear/equipment.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#218653] rounded-lg hover:opacity-90 transition-opacity"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
                >
                  View FAQ
                </Link>
              </div>
            </div>

            {/* Storefront Google Maps Embed */}
            <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
              <div className="px-4 py-3 border-b border-[#E5E5E5] flex items-center justify-between gap-3 bg-[#171717] text-white">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Hub Location Map
                </span>
                <a
                  href={buildMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E85D75] hover:text-white transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <iframe
                title="Storefront Location Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(BRAND_CONFIG.mapsQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-60 border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 min-w-0 bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-8 space-y-5 shadow-[0_12px_36px_rgba(23,23,23,0.05)]"
          >
            <div>
              <h2 className="text-2xl font-bold text-[#171717] font-display uppercase">
                Send an Enquiry
              </h2>
              <p className="text-xs text-[#777777] mt-1">
                Static frontend form: generates a pre-formatted WhatsApp or Email message with your details.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Sizing help, custom jerseys, equipment availability..."
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Message *
              </label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share sport, sizes, or team details..."
                className="w-full p-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] shadow-[0_8px_20px_rgba(181,18,43,0.22)] transition-colors"
              >
                Prepare Enquiry Message
              </button>
              {sent && (
                <>
                  <a
                    href={buildWhatsAppUrl(formattedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#218653] rounded-lg hover:opacity-90"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Open in WhatsApp
                  </a>
                  <a
                    href={buildMailtoUrl(subject || 'Store Enquiry', formattedMessage)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Open Email Client
                  </a>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
