import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ_ITEMS = [
  {
    q: 'How do customized team jersey quotations work on this static site?',
    a: 'Use the Custom Sportswear Studio to configure your sport, colors, collar, sleeve, and player size list. Submitting prepares a quotation enquiry and formats a WhatsApp or Email message — it does not place a confirmed paid order.',
  },
  {
    q: 'Are all storefront prices displayed in Indian Rupees (INR)?',
    a: 'Yes. Every product, filter ceiling, shopping bag subtotal, coupon discount, and admin listing across SPORTS HUB displays strictly in Indian Rupees (₹).',
  },
  {
    q: 'What is the typical minimum quantity for custom team kits?',
    a: 'Custom sublimated kits generally start at 10 pieces per design, though repeat add-on player jerseys can be quoted for smaller top-ups.',
  },
  {
    q: 'How is my shopping bag and wishlist saved?',
    a: 'Because this is a static frontend application with no backend database, your bag items, wishlist, coupon code, and local admin demo edits are stored strictly in your browser localStorage.',
  },
  {
    q: 'Do you support Men’s, Women’s, and Kids’ sizing in a single team order?',
    a: 'Yes. Inside the Custom Jersey Studio roster builder, each player row lets you choose Men, Women, or Kids fit alongside sizes from YXS up to 3XL.',
  },
  {
    q: 'How do I choose between English Willow and Kashmir Willow cricket bats?',
    a: 'English Willow is lighter and offers superior rebound for competitive leather-ball matches, while seasoned Kashmir Willow is denser and ideal for club nets, school practice, and heavy tennis-ball cricket.',
  },
  {
    q: 'Can schools, colleges, and corporate organizers request bulk pricing?',
    a: 'Yes. Visit the Bulk & Team Orders page to submit organization details, sport, and estimated quantity to generate a formatted bulk quotation brief.',
  },
];

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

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
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-1">
            Help &amp; Ordering Guide
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight font-display uppercase">
            Frequently Asked Questions
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(23,23,23,0.03)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-[#171717] hover:bg-[#FAF9F7] transition-colors"
                >
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#B5122B] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#414141] leading-relaxed border-t border-[#E5E5E5] pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-[#171717] text-white border border-[#292929] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 90% 30%, rgba(181, 18, 43, 0.28) 0%, transparent 60%)',
            }}
          />
          <div className="relative z-10">
            <h2 className="text-base font-bold text-white">Need sizing or team kit advice?</h2>
            <p className="text-xs text-[#E5E5E5]/80 mt-0.5">
              Contact our desk directly via the Contact page or WhatsApp.
            </p>
          </div>
          <Link
            to="/contact"
            className="relative z-10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors whitespace-nowrap shrink-0"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};
