import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Award, Building2, CheckCircle2, GraduationCap, Mail, MessageSquare, ShieldCheck, Trophy } from 'lucide-react';
import { buildMailtoUrl, buildWhatsAppUrl } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { BulkEnquiry } from '@/src/types/store';

export const TeamOrdersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { sports, addBulkEnquiry, showToast } = useStore();

  const [organizationName, setOrganizationName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [sport, setSport] = useState(searchParams.get('sport') || 'Football / Soccer');
  const [productType, setProductType] = useState(
    searchParams.get('product') || 'Team Uniforms & Match Kits'
  );
  const [quantity, setQuantity] = useState(25);
  const [customizationNeeded, setCustomizationNeeded] = useState(true);
  const [customizationDetails, setCustomizationDetails] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState<BulkEnquiry | null>(null);

  const formattedMessage = [
    `SPORTS HUB - Bulk & Academy Quotation Request`,
    `(Note: Quotation enquiry only, not a confirmed order)`,
    `--------------------------------`,
    `Organization: ${organizationName || 'N/A'}`,
    `Team / Academy: ${teamName || 'N/A'}`,
    `Sport: ${sport}`,
    `Product Type: ${productType}`,
    `Estimated Quantity: ${quantity}`,
    `Customization Required: ${customizationNeeded ? 'Yes' : 'No'}`,
    customizationNeeded && customizationDetails
      ? `Customization Specs: ${customizationDetails}`
      : '',
    `Contact Person: ${contactPerson}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Delivery Location: ${deliveryLocation}`,
    notes ? `Additional Info: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = addBulkEnquiry({
      organizationName,
      teamName,
      sport,
      productType,
      quantity,
      customizationNeeded,
      customizationDetails,
      contactPerson,
      phone,
      email,
      deliveryLocation,
      notes,
    });
    setSubmitted(record);
    showToast('Bulk Enquiry Recorded', `Reference ${record.id} saved locally.`);
  };

  return (
    <div className="bg-[#FAF9F7] min-h-screen">
      {/* Dark Carbon + Crimson Header */}
      <section className="relative bg-[#171717] text-white border-b border-[#B5122B]/40 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 35%, rgba(181, 18, 43, 0.28) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-2">
            Schools · Colleges · Academies · Clubs · Corporates
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display uppercase mb-3">
            Outfit Your Entire Team
          </h1>
          <p className="text-sm sm:text-base text-[#E5E5E5]/85 max-w-2xl leading-relaxed">
            Request volume INR pricing for custom team uniforms, school sports kits, academy equipment packs, and tournament gear. Submissions create a local quotation enquiry and generate a ready-to-send WhatsApp or Email message.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-8">
            {[
              { icon: GraduationCap, label: 'Schools & Colleges' },
              { icon: Award, label: 'Sports Academies' },
              { icon: Building2, label: 'Corporate Teams' },
              { icon: Trophy, label: 'Tournaments & Leagues' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-[#292929] border border-white/10 text-[11px] sm:text-xs font-semibold text-[#E5E5E5]"
              >
                <item.icon className="w-4 h-4 text-[#E85D75] shrink-0" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-8 space-y-6 shadow-[0_12px_36px_rgba(23,23,23,0.05)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E5E5]">
            <h2 className="text-2xl font-bold text-[#171717] font-display uppercase">
              Bulk Team &amp; Academy Quotation Form
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#218653]">
              <ShieldCheck className="w-4 h-4" />
              INR Tiered Pricing
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Organization / Institution Name *
              </label>
              <input
                type="text"
                required
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                placeholder="School, College, Club, or Company"
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Team / Academy Name *
              </label>
              <input
                type="text"
                required
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. Varsity Athletics Squad"
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Primary Sport
              </label>
              <select
                value={sport}
                onChange={(e) => setSport(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              >
                {sports.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="Multi-Sport Package">Multi-Sport Package</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Product Type *
              </label>
              <input
                type="text"
                required
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                placeholder="e.g. Jerseys, Bats, Balls, Tracksuits"
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Estimated Quantity *
              </label>
              <input
                type="number"
                min={5}
                required
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg tabular-nums focus:outline-none focus:border-[#B5122B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Delivery City / Location *
              </label>
              <input
                type="text"
                required
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                placeholder="City & State"
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#171717] cursor-pointer">
              <input
                type="checkbox"
                checked={customizationNeeded}
                onChange={(e) => setCustomizationNeeded(e.target.checked)}
                className="w-4 h-4 rounded border-[#E5E5E5] accent-[#B5122B]"
              />
              <span>Requires logo printing, player names, or custom colors</span>
            </label>
            {customizationNeeded && (
              <textarea
                rows={2}
                value={customizationDetails}
                onChange={(e) => setCustomizationDetails(e.target.value)}
                placeholder="Describe crest placement, numbering range, or custom color requirements..."
                className="w-full p-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5E5E5]">
            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Contact Person *
              </label>
              <input
                type="text"
                required
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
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
              Additional Information
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Target tournament date, budget guidelines, or split size breakdown..."
              className="w-full p-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] shadow-[0_8px_20px_rgba(181,18,43,0.22)] transition-colors"
            >
              Generate Bulk Quotation Request
            </button>

            <a
              href={buildWhatsAppUrl(formattedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#218653] rounded-lg hover:opacity-90 transition-opacity"
            >
              <MessageSquare className="w-4 h-4" />
              Send WhatsApp Enquiry
            </a>

            <a
              href={buildMailtoUrl(`Bulk Quote Enquiry: ${organizationName || 'Team Order'}`, formattedMessage)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Enquiry
            </a>
          </div>

          {submitted && (
            <div className="bg-[#218653]/10 border border-[#218653]/30 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#171717] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#218653]" />
                Bulk Quotation Request Saved Locally ({submitted.id})
              </div>
              <p className="text-xs text-[#414141]">
                Reminder: This is a quotation request only and not a confirmed order. Click “Send WhatsApp Enquiry” or “Email Enquiry” to dispatch your message.
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
