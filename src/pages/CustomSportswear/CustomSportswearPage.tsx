import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MessageSquare, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { JerseyPreview } from '@/src/components/customization/JerseyPreview';
import { BRAND_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { CustomEnquiry, CustomPlayerRow } from '@/src/types/store';

const COLOR_PRESETS = [
  { name: 'Premium Crimson', hex: '#B5122B' },
  { name: 'Carbon Black', hex: '#171717' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Royal Blue', hex: '#2878C7' },
  { name: 'Success Green', hex: '#218653' },
  { name: 'Amber Gold', hex: '#E5A12A' },
  { name: 'Deep Crimson', hex: '#800D22' },
];

const GARMENT_TYPES = [
  'Custom Jerseys',
  'Custom Football Kits',
  'Custom Cricket Uniforms',
  'Custom Basketball Uniforms',
  'Custom Volleyball Uniforms',
  'Custom Tracksuits',
  'Custom Shorts',
  'Custom Team Kits',
  'Custom Sports Jackets',
  'Custom Training T-Shirts',
];

const FABRICS = [
  '145 GSM AeroMesh DryFit',
  '165 GSM UV-Shield Pique',
  '180 GSM 4-Way Stretch Interlock',
  '240 GSM Brushed Tricot (Tracksuits)',
];

const COLLAR_STYLES = ['Crew Neck', 'Ribbed V-Neck', 'Classic Polo', 'Mandarin Zip'];
const SLEEVE_STYLES = ['Short Raglan', 'Half Sleeve', 'Full Sleeve', 'Sleeveless'];

const INITIAL_PLAYERS: CustomPlayerRow[] = [
  { id: 'r1', playerName: 'CAPTAIN', jerseyNumber: '10', size: 'L', fit: 'Men' },
  { id: 'r2', playerName: 'VICE', jerseyNumber: '7', size: 'M', fit: 'Men' },
];

export const CustomSportswearPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { sports, addCustomEnquiry, showToast } = useStore();

  const defaultSport = searchParams.get('sport') || 'Football / Soccer';

  const [sport, setSport] = useState(defaultSport);
  const [garmentType, setGarmentType] = useState('Custom Jerseys');
  const [sizingCategory, setSizingCategory] = useState<'Men' | 'Women' | 'Kids' | 'Mixed Team'>('Men');
  const [fabric, setFabric] = useState(FABRICS[0]);
  const [baseColor, setBaseColor] = useState('#B5122B');
  const [accentColor, setAccentColor] = useState('#171717');
  const [collarStyle, setCollarStyle] = useState(COLLAR_STYLES[1]);
  const [sleeveStyle, setSleeveStyle] = useState(SLEEVE_STYLES[0]);

  const [teamName, setTeamName] = useState('STRIKERS XI');
  const [playerName, setPlayerName] = useState('CAPTAIN');
  const [jerseyNumber, setJerseyNumber] = useState('10');
  const [quantity, setQuantity] = useState(15);
  const [preferredDeliveryDate, setPreferredDeliveryDate] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [requirements, setRequirements] = useState('');

  const [logoDataUrl, setLogoDataUrl] = useState<string>('');
  const [logoFileName, setLogoFileName] = useState<string>('');
  const [referenceFileName, setReferenceFileName] = useState<string>('');

  const [players, setPlayers] = useState<CustomPlayerRow[]>(INITIAL_PLAYERS);

  const [submittedRecord, setSubmittedRecord] = useState<CustomEnquiry | null>(null);
  const [validationError, setValidationError] = useState('');

  const handleResetDesign = () => {
    setSport(defaultSport);
    setGarmentType('Custom Jerseys');
    setSizingCategory('Men');
    setFabric(FABRICS[0]);
    setBaseColor('#B5122B');
    setAccentColor('#171717');
    setCollarStyle(COLLAR_STYLES[1]);
    setSleeveStyle(SLEEVE_STYLES[0]);
    setTeamName('STRIKERS XI');
    setPlayerName('CAPTAIN');
    setJerseyNumber('10');
    setQuantity(15);
    setLogoDataUrl('');
    setLogoFileName('');
    setReferenceFileName('');
    setPlayers(INITIAL_PLAYERS);
    setValidationError('');
    showToast('Design Reset', 'Restored default Crimson & Carbon kit settings.');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addPlayerRow = () => {
    setPlayers((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        playerName: '',
        jerseyNumber: String(prev.length + 1),
        size: 'M',
        fit: sizingCategory === 'Women' ? 'Women' : sizingCategory === 'Kids' ? 'Kids' : 'Men',
      },
    ]);
  };

  const updatePlayerRow = (id: string, field: keyof CustomPlayerRow, value: string) => {
    setPlayers((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const removePlayerRow = (id: string) => {
    setPlayers((prev) => prev.filter((row) => row.id !== id));
  };

  const buildSummaryText = () => {
    const rosterLines = players
      .filter((p) => p.playerName || p.jerseyNumber)
      .map((p, idx) => `  ${idx + 1}. #${p.jerseyNumber} ${p.playerName || 'TBD'} (${p.fit} - ${p.size})`)
      .join('\n');

    return [
      `SPORTS HUB - Custom Sportswear Quotation Request`,
      `(Note: Quotation enquiry only, not a confirmed order)`,
      `--------------------------------`,
      `Sport: ${sport}`,
      `Garment: ${garmentType}`,
      `Sizing Category: ${sizingCategory}`,
      `Fabric: ${fabric}`,
      `Base Color: ${baseColor} | Accent Color: ${accentColor}`,
      `Collar: ${collarStyle} | Sleeve: ${sleeveStyle}`,
      `Team Name: ${teamName}`,
      `Preview Player/Number: ${playerName} #${jerseyNumber}`,
      `Total Quantity: ${quantity}`,
      `Preferred Delivery: ${preferredDeliveryDate || 'Flexible'}`,
      `Team Logo File: ${logoFileName || 'None attached'}`,
      `Reference Design File: ${referenceFileName || 'None attached'}`,
      `Contact: ${contactName} | ${contactPhone} | ${contactEmail}`,
      rosterLines ? `Player Roster:\n${rosterLines}` : '',
      requirements ? `Additional Requirements: ${requirements}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim() || !contactName.trim() || (!contactEmail.trim() && !contactPhone.trim())) {
      setValidationError('Please enter Team Name, Contact Name, and either an Email or Phone number.');
      return;
    }
    if (quantity < 1) {
      setValidationError('Quantity must be at least 1.');
      return;
    }
    setValidationError('');

    const record = addCustomEnquiry({
      sport,
      garmentType,
      sizingCategory,
      fabric,
      baseColor,
      accentColor,
      collarStyle,
      sleeveStyle,
      teamName: teamName.trim(),
      playerName: playerName.trim(),
      jerseyNumber: jerseyNumber.trim(),
      quantity,
      preferredDeliveryDate,
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      requirements: requirements.trim(),
      players,
      logoFileName,
      referenceFileName,
    });

    setSubmittedRecord(record);
    showToast('Quotation Request Prepared', `Reference ${record.id} saved locally.`);
  };

  const summaryMessage = buildSummaryText();

  return (
    <div className="bg-[#FAF9F7] min-h-screen">
      {/* Studio Banner */}
      <section className="relative bg-[#171717] text-white overflow-hidden border-b border-[#B5122B]/40">
        <img
          src={BRAND_CONFIG.generatedMedia.customStudio}
          alt="Custom sublimated sportswear design studio"
          width={1400}
          height={500}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 40%, rgba(181,18,43,0.32) 0%, rgba(23,23,23,0.92) 70%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E85D75] mb-2">
            Bespoke Team Uniform Studio
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display uppercase mb-3">
            Create Your Team Identity
          </h1>
          <p className="text-sm sm:text-base text-[#E5E5E5]/85 max-w-2xl leading-relaxed">
            Built for cricket squads, football clubs, basketball rosters, schools, colleges, academies, and corporate teams. Customize colors, collars, sleeves, and multi-player size lists, then request your INR quotation.
          </p>
        </div>
      </section>

      {/* Two-Column White Workspace: Left = Controls, Right = Sticky Live Jersey Preview */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Customization Controls & Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 min-w-0 bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-8 space-y-7 shadow-[0_12px_36px_rgba(23,23,23,0.05)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#171717] font-display uppercase">
                  01. Kit Specification &amp; Colors
                </h2>
                <p className="text-xs text-[#777777] mt-1">
                  Configure sport, garment category, fabric weight, and jersey colors.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetDesign}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#414141] bg-[#F4F6F8] border border-[#E5E5E5] hover:border-[#B5122B] hover:text-[#B5122B] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Design
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Sport / Organization Type
                </label>
                <select
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                >
                  {sports.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="School / College Team">School / College Team</option>
                  <option value="Corporate Sports Team">Corporate Sports Team</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Garment Type
                </label>
                <select
                  value={garmentType}
                  onChange={(e) => setGarmentType(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                >
                  {GARMENT_TYPES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Sizing Category
                </label>
                <select
                  value={sizingCategory}
                  onChange={(e) =>
                    setSizingCategory(e.target.value as 'Men' | 'Women' | 'Kids' | 'Mixed Team')
                  }
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                >
                  <option value="Men">Men’s Sizing</option>
                  <option value="Women">Women’s Sizing</option>
                  <option value="Kids">Kids / Junior Sizing</option>
                  <option value="Mixed Team">Mixed Team (Men, Women &amp; Kids)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Performance Fabric
                </label>
                <select
                  value={fabric}
                  onChange={(e) => setFabric(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                >
                  {FABRICS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Collar Style
                </label>
                <select
                  value={collarStyle}
                  onChange={(e) => setCollarStyle(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                >
                  {COLLAR_STYLES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                  Sleeve Style
                </label>
                <select
                  value={sleeveStyle}
                  onChange={(e) => setSleeveStyle(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg text-[#171717] focus:outline-none focus:border-[#B5122B]"
                >
                  {SLEEVE_STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Color Swatches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-2">
                  Base Color ({baseColor})
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {COLOR_PRESETS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      title={c.name}
                      onClick={() => setBaseColor(c.hex)}
                      className={`w-7 h-7 rounded-md border-2 transition-transform ${
                        baseColor === c.hex ? 'border-[#B5122B] scale-110' : 'border-neutral-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                  <input
                    type="color"
                    value={baseColor}
                    onChange={(e) => setBaseColor(e.target.value)}
                    aria-label="Custom base color"
                    className="w-8 h-7 rounded cursor-pointer border border-neutral-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#414141] mb-2">
                  Accent / Trim Color ({accentColor})
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {COLOR_PRESETS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      title={c.name}
                      onClick={() => setAccentColor(c.hex)}
                      className={`w-7 h-7 rounded-md border-2 transition-transform ${
                        accentColor === c.hex ? 'border-[#B5122B] scale-110' : 'border-neutral-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    aria-label="Custom accent color"
                    className="w-8 h-7 rounded cursor-pointer border border-neutral-300"
                  />
                </div>
              </div>
            </div>

            {/* Personalization & Uploads */}
            <div className="pt-5 border-t border-[#E5E5E5] space-y-4">
              <h2 className="text-2xl font-bold text-[#171717] font-display uppercase">
                02. Branding, Names &amp; Artwork
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Team Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. STRIKERS XI"
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Preview Player Name
                  </label>
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="e.g. CAPTAIN"
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Preview Number
                  </label>
                  <input
                    type="text"
                    maxLength={3}
                    value={jerseyNumber}
                    onChange={(e) => setJerseyNumber(e.target.value)}
                    placeholder="10"
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg tabular-nums focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 px-4 py-3 bg-[#FAF9F7] border border-dashed border-[#E5E5E5] rounded-xl cursor-pointer hover:border-[#B5122B] transition-colors">
                  <Upload className="w-4 h-4 text-[#B5122B] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#171717] block">
                      Upload Team Logo (Preview on Chest)
                    </span>
                    <span className="text-[11px] text-[#777777] truncate block">
                      {logoFileName || 'PNG, SVG, or JPG'}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>

                <label className="flex items-center gap-3 px-4 py-3 bg-[#FAF9F7] border border-dashed border-[#E5E5E5] rounded-xl cursor-pointer hover:border-[#B5122B] transition-colors">
                  <Upload className="w-4 h-4 text-[#414141] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#171717] block">
                      Upload Reference Design
                    </span>
                    <span className="text-[11px] text-[#777777] truncate block">
                      {referenceFileName || 'Mockup image or PDF'}
                    </span>
                  </div>
                  <input
                    type="file"
                    onChange={(e) => setReferenceFileName(e.target.files?.[0]?.name || '')}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Multi-Player Roster Table */}
            <div className="pt-5 border-t border-[#E5E5E5] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-[#171717] font-display uppercase">
                    03. Multi-Player &amp; Size List
                  </h2>
                  <p className="text-xs text-[#777777]">
                    Add individual player names, numbers, and garment sizes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addPlayerRow}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase text-white bg-[#171717] rounded-lg hover:bg-[#B5122B] transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Player
                </button>
              </div>

              <div className="space-y-2.5 sm:space-y-2">
                {players.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-2 sm:grid-cols-12 gap-2 items-center p-3 sm:p-0 bg-[#FAF9F7] sm:bg-transparent border border-[#E5E5E5] sm:border-0 rounded-xl sm:rounded-none"
                  >
                    <input
                      type="text"
                      value={row.playerName}
                      onChange={(e) => updatePlayerRow(row.id, 'playerName', e.target.value)}
                      placeholder="Player Name"
                      className="col-span-2 sm:col-span-5 h-10 sm:h-9 px-2.5 text-xs bg-[#FFFFFF] sm:bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                    />
                    <input
                      type="text"
                      value={row.jerseyNumber}
                      onChange={(e) => updatePlayerRow(row.id, 'jerseyNumber', e.target.value)}
                      placeholder="Jersey #"
                      className="col-span-1 sm:col-span-2 h-10 sm:h-9 px-2.5 text-xs bg-[#FFFFFF] sm:bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg tabular-nums focus:outline-none focus:border-[#B5122B]"
                    />
                    <select
                      value={row.fit}
                      onChange={(e) => updatePlayerRow(row.id, 'fit', e.target.value)}
                      className="col-span-1 sm:col-span-2 h-10 sm:h-9 px-2 text-xs bg-[#FFFFFF] sm:bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                    >
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Kids">Kids</option>
                    </select>
                    <select
                      value={row.size}
                      onChange={(e) => updatePlayerRow(row.id, 'size', e.target.value)}
                      className="col-span-1 sm:col-span-2 h-10 sm:h-9 px-2 text-xs bg-[#FFFFFF] sm:bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                    >
                      {['YXS', 'YS', 'YM', 'YL', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'].map(
                        (s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        )
                      )}
                    </select>
                    <button
                      type="button"
                      onClick={() => removePlayerRow(row.id)}
                      aria-label="Remove player"
                      className="col-span-1 sm:col-span-1 h-10 sm:h-9 flex items-center justify-center rounded-lg border border-[#E5E5E5] sm:border-0 bg-white sm:bg-transparent text-[#777777] hover:text-[#B5122B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity, Timeline & Contact */}
            <div className="pt-5 border-t border-[#E5E5E5] space-y-4">
              <h2 className="text-2xl font-bold text-[#171717] font-display uppercase">
                04. Quantity &amp; Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Total Kit Quantity *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg tabular-nums focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Preferred Delivery Date
                  </label>
                  <input
                    type="date"
                    value={preferredDeliveryDate}
                    onChange={(e) => setPreferredDeliveryDate(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Coach / Coordinator Name"
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="coordinator@team.example"
                    className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase text-[#414141] mb-1.5">
                    Additional Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Sponsor logos, goalkeeper alternate color, matching socks, etc."
                    className="w-full p-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                  />
                </div>
              </div>
            </div>

            {validationError && (
              <p className="text-xs font-semibold text-[#B5122B] bg-[#FCE8EC] border border-[#B5122B]/30 rounded-lg p-3">
                {validationError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto justify-center px-6 py-3 text-sm font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] shadow-[0_10px_24px_rgba(181,18,43,0.22)] transition-colors whitespace-nowrap"
              >
                Request Quotation
              </button>

              <a
                href={buildWhatsAppUrl(summaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white bg-[#218653] rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                Send via WhatsApp
              </a>

              <a
                href={buildMailtoUrl(`Custom Sportswear Quote: ${teamName}`, summaryMessage)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#171717] bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg hover:border-[#B5122B] hover:text-[#B5122B] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                Email Quote
              </a>
            </div>

            {submittedRecord && (
              <div className="bg-[#218653]/10 border border-[#218653]/30 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-[#171717] font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#218653]" />
                  Quotation Enquiry Saved Locally ({submittedRecord.id})
                </div>
                <p className="text-xs text-[#414141] leading-relaxed">
                  Important: This is a quotation request only and not a confirmed order. Use the WhatsApp or Email buttons above to dispatch your formatted brief directly.
                </p>
              </div>
            )}
          </form>

          {/* Right Panel: Sticky Live 3D Jersey Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 min-w-0">
            <JerseyPreview
              baseColor={baseColor}
              accentColor={accentColor}
              teamName={teamName}
              playerName={playerName}
              jerseyNumber={jerseyNumber}
              collarStyle={collarStyle}
              sleeveStyle={sleeveStyle}
              logoDataUrl={logoDataUrl}
            />

            <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-5 space-y-2 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-[#B5122B]">
                  Live Kit Summary
                </span>
                <span className="font-mono font-bold text-[#171717] tabular-nums">
                  {quantity} Kits · {fabric.split(' ')[0]} {fabric.split(' ')[1]}
                </span>
              </div>
              <p className="text-xs text-[#777777] leading-relaxed">
                <strong className="text-[#171717]">Quotation Notice (Static Frontend):</strong>{' '}
                Submitting this form saves a local quotation draft and prepares your WhatsApp or Email brief without processing an online payment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
