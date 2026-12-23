import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  FileText,
  FolderKanban,
  Layers,
  Package,
  Plus,
  RotateCcw,
  Settings,
  Shirt,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { BRAND_CONFIG } from '@/src/config/brand';
import { useStore } from '@/src/context/StoreContext';
import { MAIN_CATEGORIES } from '@/src/data/categories';
import { hydrateProduct } from '@/src/data/productsCore';
import { AudienceType, MainCategory } from '@/src/types/store';
import { formatINR } from '@/src/utils/currency';

type AdminTab =
  | 'overview'
  | 'products'
  | 'sports'
  | 'categories'
  | 'custom'
  | 'bulk'
  | 'customers'
  | 'reports'
  | 'settings';

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    sports,
    customEnquiries,
    bulkEnquiries,
    addProduct,
    updateProduct,
    deleteProduct,
    updateSportCategory,
    updateCustomEnquiryStatus,
    updateBulkEnquiryStatus,
    resetDemoData,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  // Add Demo Product state (INR)
  const [newName, setNewName] = useState('');
  const [newSportSlug, setNewSportSlug] = useState('football');
  const [newCategory, setNewCategory] = useState<MainCategory>('Equipment');
  const [newAudience] = useState<AudienceType>('Unisex');
  const [newPrice, setNewPrice] = useState(1499);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return products.slice(0, 30);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.sport.toLowerCase().includes(q)
      )
      .slice(0, 30);
  }, [products, searchTerm]);

  const categoryBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return Object.entries(map);
  }, [products]);

  const catalogStats = useMemo(() => {
    const totalValue = products.reduce((sum, p) => sum + (p.discountPrice ?? p.price), 0);
    const inStockCount = products.filter((p) => p.inStock).length;
    const avgPrice = products.length ? Math.round(totalValue / products.length) : 0;
    return { totalValue, inStockCount, avgPrice };
  }, [products]);

  const demoCustomers = useMemo(() => {
    const list: { name: string; contact: string; type: string; sport: string }[] = [];
    customEnquiries.forEach((c) => {
      list.push({
        name: `${c.contactName} (${c.teamName})`,
        contact: c.contactEmail || c.contactPhone || 'N/A',
        type: 'Custom Jersey Enquiry',
        sport: c.sport,
      });
    });
    bulkEnquiries.forEach((b) => {
      list.push({
        name: `${b.contactPerson} (${b.organizationName})`,
        contact: b.email || b.phone || 'N/A',
        type: 'Bulk Order Enquiry',
        sport: b.sport,
      });
    });
    return list;
  }, [customEnquiries, bulkEnquiries]);

  const handleAddDemoProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const sportObj = sports.find((s) => s.slug === newSportSlug) || sports[0];
    const id = Date.now();
    const created = hydrateProduct({
      id,
      sku: `DEMO-${String(id).slice(-4)}`,
      name: newName.trim(),
      sport: sportObj.name,
      sportSlug: sportObj.slug,
      category: newCategory,
      subcategory: sportObj.subcategories[0] || newCategory,
      audience: newAudience,
      brand: 'SPORTS HUB Pro',
      price: Math.max(99, Math.round(newPrice)),
      description: 'Added via local browser demonstration dashboard.',
      specs: { Source: 'Local Browser Demo', Currency: 'INR' },
      sizes: ['S', 'M', 'L'],
      colors: [{ name: 'Premium Crimson', hex: '#B5122B', accentHex: '#171717' }],
      visualType:
        newCategory === 'Clothing'
          ? 'jersey'
          : newCategory === 'Footwear'
          ? 'running-shoes'
          : 'football-ball',
      isRuntimeDemo: true,
      rating: 4.8,
      reviewCount: 1,
      featured: true,
    });
    addProduct(created);
    setNewName('');
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Dashboard', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'sports', label: 'Sports (28)', icon: Layers },
    { id: 'categories', label: 'Categories', icon: FolderKanban },
    { id: 'custom', label: 'Customization Enquiries', icon: Shirt },
    { id: 'bulk', label: 'Bulk Orders', icon: Users },
    { id: 'customers', label: 'Customers', icon: UserCheck },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="bg-[#FAF9F7] min-h-screen py-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Explicit Local Demo Disclosure Banner */}
        <div className="bg-[#171717] text-white border border-[#E5A12A]/40 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(23,23,23,0.12)]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#E5A12A] shrink-0 mt-0.5" />
            <div className="text-xs text-[#E5E5E5]/85 leading-relaxed">
              <strong className="font-bold text-white block text-sm">
                Local Demonstration Dashboard (Frontend Only — Not Production Auth)
              </strong>
              There is no backend server, database, or authentication. All product edits, enquiry status changes, and demo additions persist exclusively in this browser’s localStorage in INR (₹).
            </div>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
        </div>

        {/* Main Sidebar + Content Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Dark Carbon Sidebar (horizontal pill bar on mobile, sticky sidebar on desktop) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto bg-[#171717] text-white rounded-2xl p-3 sm:p-4 border border-[#292929] shadow-[0_12px_32px_rgba(23,23,23,0.12)] min-w-0">
            <div className="px-2 sm:px-3 py-2 mb-2 border-b border-white/10">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#E85D75]">
                Local Admin Console
              </p>
              <h1 className="text-xl font-extrabold font-display uppercase tracking-wide">
                {BRAND_CONFIG.name} Desk
              </h1>
            </div>
            <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-1 lg:pb-0">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`lg:w-full shrink-0 flex items-center gap-2 lg:gap-2.5 px-3 py-2.5 text-xs font-bold rounded-xl transition-colors text-left whitespace-nowrap ${
                      active
                        ? 'bg-[#B5122B] text-white'
                        : 'text-[#E5E5E5]/80 hover:bg-[#292929] hover:text-white'
                    }`}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Panel */}
          <div className="lg:col-span-9 space-y-6 min-w-0">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                  {[
                    { label: 'Catalog Products', value: products.length },
                    { label: 'Sport Disciplines', value: sports.length },
                    { label: 'Custom Kit Enquiries', value: customEnquiries.length },
                    { label: 'Avg Product Price', value: formatINR(catalogStats.avgPrice) },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-5 shadow-[0_8px_24px_rgba(23,23,23,0.04)] min-w-0"
                    >
                      <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#777777]">
                        {kpi.label}
                      </p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#171717] tabular-nums mt-1 font-display break-words">
                        {kpi.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-4 sm:p-6 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
                  <h2 className="text-xl font-bold text-[#171717] font-display uppercase mb-4">
                    Inventory By Category
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                    {categoryBreakdown.map(([cat, count]) => (
                      <div
                        key={cat}
                        className="p-3 sm:p-4 bg-[#F4F6F8] border border-[#E5E5E5] rounded-xl flex items-center justify-between gap-2 min-w-0"
                      >
                        <span className="text-xs font-bold text-[#171717] truncate">{cat}</span>
                        <span className="px-2.5 py-0.5 text-sm font-extrabold bg-[#171717] text-white rounded tabular-nums">
                          {count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddDemoProduct}
                  className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end shadow-[0_8px_24px_rgba(23,23,23,0.04)]"
                >
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-[#414141] mb-1">
                      New Product Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Match Training Bibs"
                      className="w-full h-9 px-3 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#B5122B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#414141] mb-1">
                      Sport
                    </label>
                    <select
                      value={newSportSlug}
                      onChange={(e) => setNewSportSlug(e.target.value)}
                      className="w-full h-9 px-2 text-xs border border-[#E5E5E5] rounded-lg bg-[#F4F6F8] focus:outline-none focus:border-[#B5122B]"
                    >
                      {sports.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#414141] mb-1">
                      Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as MainCategory)}
                      className="w-full h-9 px-2 text-xs border border-[#E5E5E5] rounded-lg bg-[#F4F6F8] focus:outline-none focus:border-[#B5122B]"
                    >
                      {[
                        'Clothing',
                        'Footwear',
                        'Equipment',
                        'Protective Gear',
                        'Accessories',
                        'Team Kits',
                      ].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#414141] mb-1">
                      Price (₹ INR)
                    </label>
                    <input
                      type="number"
                      min={99}
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                      className="w-full h-9 px-2.5 text-sm bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg tabular-nums focus:outline-none focus:border-[#B5122B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-9 px-4 inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase text-white bg-[#B5122B] rounded-lg hover:bg-[#800D22] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Item
                  </button>
                </form>

                <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
                  <div className="p-4 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="text-base font-bold text-[#171717]">
                      Product Manager (Showing up to 30 of {products.length})
                    </h2>
                    <input
                      type="search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter by name, SKU, or sport..."
                      className="h-9 px-3 text-xs bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg sm:w-64 focus:outline-none focus:border-[#B5122B]"
                    />
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-xs">
                      <thead className="bg-[#171717] text-white uppercase">
                        <tr>
                          <th className="px-4 py-3">SKU</th>
                          <th className="px-4 py-3">Product Name</th>
                          <th className="px-4 py-3">Sport</th>
                          <th className="px-4 py-3">Price (₹ INR)</th>
                          <th className="px-4 py-3">Stock</th>
                          <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E5E5]">
                        {filteredProducts.map((p) => (
                          <tr key={p.id} className="hover:bg-[#FAF9F7]">
                            <td className="px-4 py-2.5 font-mono text-[#777777]">{p.sku}</td>
                            <td className="px-4 py-2.5 font-bold text-[#171717]">{p.name}</td>
                            <td className="px-4 py-2.5 text-[#414141]">{p.sport}</td>
                            <td className="px-4 py-2.5">
                              <input
                                type="number"
                                min={99}
                                value={p.price}
                                onChange={(e) =>
                                  updateProduct({ ...p, price: Math.max(99, Number(e.target.value)) })
                                }
                                aria-label={`Edit INR price for ${p.name}`}
                                className="w-24 h-8 px-2 bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg tabular-nums font-semibold focus:outline-none focus:border-[#B5122B]"
                              />
                            </td>
                            <td className="px-4 py-2.5">
                              <button
                                type="button"
                                onClick={() => updateProduct({ ...p, inStock: !p.inStock })}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                                  p.inStock
                                    ? 'bg-[#218653]/10 text-[#218653] border border-[#218653]/30'
                                    : 'bg-[#FCE8EC] text-[#B5122B] border border-[#B5122B]/30'
                                }`}
                              >
                                {p.inStock ? 'In Stock' : 'Out'}
                              </button>
                            </td>
                            <td className="px-4 py-2.5 text-right">
                              <button
                                type="button"
                                onClick={() => deleteProduct(p.id)}
                                aria-label={`Delete ${p.name}`}
                                className="text-[#777777] hover:text-[#B5122B] p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sports' && (
              <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
                <div className="p-4 border-b border-[#E5E5E5]">
                  <h2 className="text-base font-bold text-[#171717]">
                    All {sports.length} Sport Disciplines
                  </h2>
                </div>
                <div className="divide-y divide-[#E5E5E5]">
                  {sports.map((s) => (
                    <div
                      key={s.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex-1">
                        <p className="font-bold text-sm text-[#171717]">{s.name}</p>
                        <p className="text-xs text-[#777777] mt-0.5">{s.shortDesc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateSportCategory({ ...s, featured: !s.featured })}
                        className={`px-3 py-1.5 text-xs font-bold uppercase rounded-lg border transition-colors ${
                          s.featured
                            ? 'bg-[#B5122B] text-white border-[#B5122B]'
                            : 'bg-[#FFFFFF] text-[#171717] border-[#E5E5E5]'
                        }`}
                      >
                        {s.featured ? 'Featured Sport' : 'Standard'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'categories' && (
              <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 space-y-4 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
                <h2 className="text-xl font-bold text-[#171717] font-display uppercase">
                  Product Category Structure
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {MAIN_CATEGORIES.map((cat) => {
                    const count = products.filter((p) => p.category === cat.id).length;
                    return (
                      <div
                        key={cat.id}
                        className="p-4 bg-[#F4F6F8] border border-[#E5E5E5] rounded-xl space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-sm text-[#171717]">{cat.name}</h3>
                          <span className="text-xs font-bold text-[#B5122B] tabular-nums">
                            {count} items
                          </span>
                        </div>
                        <p className="text-xs text-[#414141]">{cat.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'custom' && (
              <div className="space-y-4">
                {customEnquiries.length === 0 ? (
                  <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-8 text-center text-sm text-[#777777]">
                    No customization enquiries submitted yet in this browser.
                  </div>
                ) : (
                  customEnquiries.map((eq) => (
                    <div
                      key={eq.id}
                      className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#777777]">
                          <span className="font-mono font-bold text-[#B5122B]">{eq.id}</span>
                          <span>·</span>
                          <span>{eq.sport}</span>
                          <span>·</span>
                          <span className="tabular-nums">{eq.quantity} pcs</span>
                        </div>
                        <p className="text-base font-bold text-[#171717]">
                          {eq.teamName} — {eq.garmentType}
                        </p>
                        <p className="text-xs text-[#414141]">
                          Contact: {eq.contactName} ({eq.contactEmail || eq.contactPhone})
                        </p>
                      </div>
                      <select
                        value={eq.status}
                        onChange={(e) =>
                          updateCustomEnquiryStatus(eq.id, e.target.value as typeof eq.status)
                        }
                        className="h-9 px-3 text-xs font-bold bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg"
                      >
                        <option value="New">Status: New</option>
                        <option value="In Review">Status: In Review</option>
                        <option value="Quoted">Status: Quoted</option>
                        <option value="Archived">Status: Archived</option>
                      </select>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'bulk' && (
              <div className="space-y-4">
                {bulkEnquiries.length === 0 ? (
                  <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-8 text-center text-sm text-[#777777]">
                    No bulk team enquiries submitted yet in this browser.
                  </div>
                ) : (
                  bulkEnquiries.map((eq) => (
                    <div
                      key={eq.id}
                      className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#777777]">
                          <span className="font-mono font-bold text-[#B5122B]">{eq.id}</span>
                          <span>·</span>
                          <span>{eq.sport}</span>
                          <span>·</span>
                          <span className="tabular-nums">{eq.quantity} units</span>
                        </div>
                        <p className="text-base font-bold text-[#171717]">
                          {eq.organizationName} ({eq.teamName})
                        </p>
                        <p className="text-xs text-[#414141]">
                          {eq.productType} · {eq.deliveryLocation} · Contact: {eq.contactPerson}
                        </p>
                      </div>
                      <select
                        value={eq.status}
                        onChange={(e) =>
                          updateBulkEnquiryStatus(eq.id, e.target.value as typeof eq.status)
                        }
                        className="h-9 px-3 text-xs font-bold bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg"
                      >
                        <option value="New">Status: New</option>
                        <option value="In Review">Status: In Review</option>
                        <option value="Quoted">Status: Quoted</option>
                        <option value="Archived">Status: Archived</option>
                      </select>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'customers' && (
              <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
                <div className="p-4 border-b border-[#E5E5E5]">
                  <h2 className="text-base font-bold text-[#171717]">
                    Local Enquiry Contacts ({demoCustomers.length})
                  </h2>
                </div>
                {demoCustomers.length === 0 ? (
                  <p className="p-8 text-center text-sm text-[#777777]">
                    Contacts appear here once a user submits a Custom Jersey or Bulk Team enquiry locally.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E5E5E5]">
                    {demoCustomers.map((cust, i) => (
                      <div key={i} className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="min-w-0">
                          <p className="font-bold text-[#171717] break-words">{cust.name}</p>
                          <p className="text-[#777777] mt-0.5 break-all">{cust.contact}</p>
                        </div>
                        <div className="text-right">
                          <span className="px-2.5 py-1 rounded bg-[#F4F6F8] font-semibold text-[#171717]">
                            {cust.type}
                          </span>
                          <p className="text-[#B5122B] font-bold mt-1">{cust.sport}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 space-y-4 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
                <h2 className="text-xl font-bold text-[#171717] font-display uppercase">
                  Catalog Summary Report (INR)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#F4F6F8] border border-[#E5E5E5]">
                    <p className="text-xs font-bold uppercase text-[#777777]">In-Stock Items</p>
                    <p className="text-2xl font-extrabold text-[#218653] tabular-nums mt-1">
                      {catalogStats.inStockCount} / {products.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F4F6F8] border border-[#E5E5E5]">
                    <p className="text-xs font-bold uppercase text-[#777777]">Average Unit Price</p>
                    <p className="text-2xl font-extrabold text-[#171717] tabular-nums mt-1">
                      {formatINR(catalogStats.avgPrice)}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F4F6F8] border border-[#E5E5E5]">
                    <p className="text-xs font-bold uppercase text-[#777777]">Combined Catalog Value</p>
                    <p className="text-2xl font-extrabold text-[#B5122B] tabular-nums mt-1">
                      {formatINR(catalogStats.totalValue)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-2xl p-6 space-y-4 shadow-[0_8px_24px_rgba(23,23,23,0.04)]">
                <h2 className="text-xl font-bold text-[#171717] font-display uppercase">
                  Storefront Demo Configuration
                </h2>
                <dl className="divide-y divide-[#E5E5E5] text-sm">
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#777777]">Brand Name</dt>
                    <dd className="font-bold text-[#171717]">{BRAND_CONFIG.name}</dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#777777]">Currency Configuration</dt>
                    <dd className="font-bold text-[#B5122B]">
                      {BRAND_CONFIG.currencyCode} ({BRAND_CONFIG.currencySymbol}) Only
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#777777]">Free Shipping Threshold</dt>
                    <dd className="font-bold text-[#171717] tabular-nums">
                      {formatINR(BRAND_CONFIG.freeShippingThreshold)}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#777777]">Configured WhatsApp Number</dt>
                    <dd className="font-mono text-xs text-[#171717]">{BRAND_CONFIG.whatsappDisplay}</dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#777777]">Demo Coupons Active</dt>
                    <dd className="font-mono text-xs text-[#171717]">
                      {BRAND_CONFIG.demoCoupons.map((c) => c.code).join(', ')}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
