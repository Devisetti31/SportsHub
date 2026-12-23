import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Layers, ShieldCheck, Shirt, Users } from 'lucide-react';
import { Tilt3DCard } from '@/src/components/common/Tilt3DCard';
import { BRAND_CONFIG } from '@/src/config/brand';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FAF9F7] min-h-screen">
      <section className="relative bg-[#171717] text-white py-16 border-b border-[#B5122B]/40 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 35%, rgba(181, 18, 43, 0.28) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75]">
              About {BRAND_CONFIG.name}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display uppercase text-balance">
              Built For Every Athlete, Club &amp; Academy
            </h1>
            <p className="text-sm sm:text-base text-[#E5E5E5]/85 leading-relaxed">
              {BRAND_CONFIG.name} unifies technical sportswear, custom sublimated team kits, athletic footwear, protective equipment, and tournament hardware across 28 distinct sports under one high-performance storefront priced transparently in INR.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/sports"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] shadow-[0_8px_20px_rgba(181,18,43,0.28)] transition-colors"
              >
                Explore 28 Sports
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/custom-sportswear"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#292929] border border-white/15 rounded-lg hover:border-[#B5122B] transition-colors"
              >
                Custom Team Studio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 perspective-stage">
            <Tilt3DCard intensity={7}>
              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/9] shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
                <img
                  src={BRAND_CONFIG.generatedMedia.heroCampaign}
                  alt="Athletes competing on track"
                  width={800}
                  height={450}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Layers,
              title: '28 Sport Disciplines',
              desc: 'Dedicated catalogs from Football, Cricket, and Basketball to Kabaddi, Kho-Kho, Archery, and Swimming.',
            },
            {
              icon: Shirt,
              title: 'Sublimated Teamwear',
              desc: 'Color-fast, breathable jerseys, tracksuits, and uniforms personalized for schools, clubs, and corporate teams.',
            },
            {
              icon: ShieldCheck,
              title: 'Tested Protection',
              desc: 'Titanium-grille helmets, multi-density boxing gloves, shin guards, and knee supports.',
            },
            {
              icon: Users,
              title: 'All Age Fits',
              desc: 'Separate sizing and ergonomic cuts for Men, Women, and Kids ages 5 to 15.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#B5122B] rounded-2xl p-6 space-y-3 transition-colors shadow-[0_6px_20px_rgba(23,23,23,0.04)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FCE8EC] text-[#B5122B] flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#171717]">{item.title}</h2>
              <p className="text-sm text-[#414141] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#171717] text-white border border-[#292929] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 90% 20%, rgba(181, 18, 43, 0.28) 0%, transparent 55%)',
            }}
          />
          <div className="relative z-10 space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E85D75]">
              <Award className="w-4 h-4" />
              Institutional &amp; Academy Partnerships
            </div>
            <h3 className="text-2xl font-bold text-white font-display uppercase">
              Outfitting a School, College, or Corporate Tournament?
            </h3>
            <p className="text-sm text-[#E5E5E5]/85">
              Submit your roster and quantity requirements through our Bulk Order Desk to receive a tailored INR quotation brief via WhatsApp or email.
            </p>
          </div>
          <Link
            to="/team-orders"
            className="relative z-10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors whitespace-nowrap shrink-0"
          >
            Request Bulk Quotation
          </Link>
        </div>
      </section>
    </div>
  );
};
