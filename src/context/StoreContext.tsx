import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_CONFIG } from '@/src/config/brand';
import { INITIAL_PRODUCTS_DATA } from '@/src/data/products';
import { SPORTS_DATA } from '@/src/data/sports';
import {
  BulkEnquiry,
  CartItem,
  CustomEnquiry,
  OrderRecord,
  Product,
  ProductColor,
  ShippingAddress,
  SportCategory,
  TransactionMode,
} from '@/src/types/store';

interface ToastMessage {
  id: string;
  title: string;
  detail?: string;
}

interface StoreContextValue {
  products: Product[];
  sports: SportCategory[];
  cart: CartItem[];
  wishlistIds: number[];
  appliedCouponCode: string | null;
  isCartDrawerOpen: boolean;
  quickViewProduct: Product | null;
  customEnquiries: CustomEnquiry[];
  bulkEnquiries: BulkEnquiry[];
  orders: OrderRecord[];
  latestOrder: OrderRecord | null;
  toasts: ToastMessage[];
  cartItemCount: number;
  cartSubtotal: number;
  discountAmount: number;
  cartTotal: number;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, options?: { size?: string; color?: ProductColor; quantity?: number; openDrawer?: boolean }) => void;
  removeFromCart: (cartKey: string) => void;
  updateCartQuantity: (cartKey: string, delta: number) => void;
  updateCartItemVariant: (cartKey: string, updates: { size?: string; color?: ProductColor }) => void;
  clearCart: () => void;
  placeOrder: (params: {
    address: ShippingAddress;
    transactionMode: TransactionMode;
    transactionDetail?: string;
  }) => OrderRecord;
  getOrderById: (id: string) => OrderRecord | undefined;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  moveWishlistToCart: (product: Product) => void;
  addCustomEnquiry: (enquiry: Omit<CustomEnquiry, 'id' | 'createdAt' | 'status'>) => CustomEnquiry;
  updateCustomEnquiryStatus: (id: string, status: CustomEnquiry['status']) => void;
  addBulkEnquiry: (enquiry: Omit<BulkEnquiry, 'id' | 'createdAt' | 'status'>) => BulkEnquiry;
  updateBulkEnquiryStatus: (id: string, status: BulkEnquiry['status']) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  updateSportCategory: (sport: SportCategory) => void;
  resetDemoData: () => void;
  showToast: (title: string, detail?: string) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEYS = {
  CART: 'sportshub_cart_v6',
  WISHLIST: 'sportshub_wishlist_v1',
  COUPON: 'sportshub_coupon_v1',
  PRODUCTS: 'sportshub_admin_products_v6',
  SPORTS: 'sportshub_admin_sports_v5',
  CUSTOM_ENQUIRIES: 'sportshub_custom_enquiries_v1',
  BULK_ENQUIRIES: 'sportshub_bulk_enquiries_v1',
  ORDERS: 'sportshub_orders_v1',
};

const SEEDED_CUSTOM_ENQUIRIES: CustomEnquiry[] = [
  {
    id: 'CE-1041',
    createdAt: '2026-12-18T10:20:00Z',
    status: 'Quoted',
    sport: 'Football / Soccer',
    garmentType: 'Custom Football Kit (Jersey + Shorts)',
    sizingCategory: 'Men',
    fabric: '150 GSM AeroMesh DryFit',
    baseColor: '#1D4ED8',
    accentColor: '#FFFFFF',
    collarStyle: 'Ribbed V-Neck',
    sleeveStyle: 'Short Raglan',
    teamName: 'NORTHSIDE UNITED',
    playerName: 'VANCE',
    jerseyNumber: '10',
    quantity: 24,
    preferredDeliveryDate: '2027-01-15',
    contactName: 'Marcus Vance',
    contactEmail: 'marcus.demo@example.com',
    contactPhone: '+1-555-0142',
    requirements: 'Include crest print on left chest and sequential numbers 1-24.',
    players: [
      { id: 'p1', playerName: 'VANCE', jerseyNumber: '10', size: 'L', fit: 'Men' },
      { id: 'p2', playerName: 'SILVA', jerseyNumber: '7', size: 'M', fit: 'Men' },
    ],
  },
  {
    id: 'CE-1042',
    createdAt: '2026-12-19T14:45:00Z',
    status: 'New',
    sport: 'Cricket',
    garmentType: 'Custom Cricket Uniform',
    sizingCategory: 'Mixed Team',
    fabric: '165 GSM UV-Shield Pique',
    baseColor: '#1E3A8A',
    accentColor: '#DC2626',
    collarStyle: 'Classic Polo',
    sleeveStyle: 'Half Sleeve',
    teamName: 'METRO WANDERERS',
    playerName: 'NAIR',
    jerseyNumber: '18',
    quantity: 18,
    preferredDeliveryDate: '2027-01-25',
    contactName: 'Priya Nair',
    contactEmail: 'priya.demo@example.com',
    contactPhone: '+1-555-0177',
    requirements: 'ODI colored kit with matching cricket caps.',
    players: [{ id: 'p3', playerName: 'NAIR', jerseyNumber: '18', size: 'M', fit: 'Women' }],
  },
];

const SEEDED_BULK_ENQUIRIES: BulkEnquiry[] = [
  {
    id: 'BE-2019',
    createdAt: '2026-12-17T09:15:00Z',
    status: 'In Review',
    organizationName: 'Westbridge Collegiate Athletics',
    teamName: 'Varsity Basketball & Volleyball',
    sport: 'Basketball',
    productType: 'Reversible Team Kits + Court Balls',
    quantity: 45,
    customizationNeeded: true,
    customizationDetails: 'Team name screen print front & back numbers',
    contactPerson: 'Elena Rostova',
    phone: '+1-555-0188',
    email: 'elena.demo@example.com',
    deliveryLocation: 'Westbridge Campus Athletic Complex',
    notes: 'Seeking academic bulk pricing ahead of spring tournament.',
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function sanitizeProducts(list: Product[]): Product[] {
  const defaultById = new Map(INITIAL_PRODUCTS_DATA.map((p) => [p.id, p]));
  return list.map((p) => {
    const def = defaultById.get(p.id);
    if (!p.isRuntimeDemo && def) {
      return { ...p, image: def.image, photoStatus: def.photoStatus };
    }
    if (!p.image || p.image.endsWith('.svg')) {
      return def ? { ...p, image: def.image, photoStatus: def.photoStatus } : p;
    }
    return p;
  });
}

function sanitizeSports(list: SportCategory[]): SportCategory[] {
  const defaultBySlug = new Map(SPORTS_DATA.map((s) => [s.slug, s]));
  return list.map((s) => {
    const def = defaultBySlug.get(s.slug);
    if (def) {
      return { ...s, heroPhoto: def.heroPhoto, photoStatus: def.photoStatus };
    }
    return s;
  });
}

function sanitizeCart(list: CartItem[]): CartItem[] {
  const defaultById = new Map(INITIAL_PRODUCTS_DATA.map((p) => [p.id, p]));
  return list.map((item) => {
    const def = defaultById.get(item.productId);
    if (def) {
      return { ...item, image: def.image };
    }
    return item;
  });
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    sanitizeProducts(readJson<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS_DATA))
  );
  const [sports, setSports] = useState<SportCategory[]>(() =>
    sanitizeSports(readJson<SportCategory[]>(STORAGE_KEYS.SPORTS, SPORTS_DATA))
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    sanitizeCart(readJson<CartItem[]>(STORAGE_KEYS.CART, []))
  );
  const [wishlistIds, setWishlistIds] = useState<number[]>(() =>
    readJson<number[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    readJson<string | null>(STORAGE_KEYS.COUPON, null)
  );
  const [customEnquiries, setCustomEnquiries] = useState<CustomEnquiry[]>(() =>
    readJson<CustomEnquiry[]>(STORAGE_KEYS.CUSTOM_ENQUIRIES, SEEDED_CUSTOM_ENQUIRIES)
  );
  const [bulkEnquiries, setBulkEnquiries] = useState<BulkEnquiry[]>(() =>
    readJson<BulkEnquiry[]>(STORAGE_KEYS.BULK_ENQUIRIES, SEEDED_BULK_ENQUIRIES)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readJson<OrderRecord[]>(STORAGE_KEYS.ORDERS, [])
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const openQuickView = useCallback((product: Product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(appliedCouponCode));
    } catch {
      // ignore
    }
  }, [appliedCouponCode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SPORTS, JSON.stringify(sports));
    } catch {
      // ignore
    }
  }, [sports]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_ENQUIRIES, JSON.stringify(customEnquiries));
    } catch {
      // ignore
    }
  }, [customEnquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BULK_ENQUIRIES, JSON.stringify(bulkEnquiries));
    } catch {
      // ignore
    }
  }, [bulkEnquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, detail?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, detail }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: { size?: string; color?: ProductColor; quantity?: number; openDrawer?: boolean }
    ) => {
      const selectedSize = options?.size || product.sizes[0] || 'Standard';
      const selectedColor = options?.color || product.colors[0] || { name: 'Standard', hex: '#1D4ED8' };
      const qty = Math.max(1, options?.quantity || 1);
      const unitPrice = product.discountPrice ?? product.price;
      const cartKey = `${product.id}__${selectedSize}__${selectedColor.name}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey ? { ...item, quantity: item.quantity + qty } : item
          );
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            name: product.name,
            sport: product.sport,
            sku: product.sku,
            price: unitPrice,
            image: product.image,
            visualType: product.visualType,
            color: selectedColor,
            size: selectedSize,
            quantity: qty,
          },
        ];
      });

      showToast('Added to Bag', `${product.name} (${selectedSize})`);
      if (options?.openDrawer) {
        setIsCartDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const updateCartQuantity = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const updateCartItemVariant = useCallback(
    (cartKey: string, updates: { size?: string; color?: ProductColor }) => {
      setCart((prev) => {
        const target = prev.find((item) => item.cartKey === cartKey);
        if (!target) return prev;
        const nextSize = updates.size ?? target.size;
        const nextColor = updates.color ?? target.color;
        const nextKey = `${target.productId}__${nextSize}__${nextColor.name}`;
        if (nextKey === cartKey) return prev;

        const duplicate = prev.find((item) => item.cartKey === nextKey);
        if (duplicate) {
          return prev
            .filter((item) => item.cartKey !== cartKey)
            .map((item) =>
              item.cartKey === nextKey
                ? { ...item, quantity: item.quantity + target.quantity }
                : item
            );
        }

        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, cartKey: nextKey, size: nextSize, color: nextColor }
            : item
        );
      });
    },
    []
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCouponCode(null);
  }, []);

  const applyCoupon = useCallback((rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    const match = BRAND_CONFIG.demoCoupons.find((c) => c.code === clean);
    if (!match) {
      return {
        ok: false,
        message: 'Coupon not recognized. Try TEAM15 or PLAY10.',
      };
    }
    setAppliedCouponCode(match.code);
    return {
      ok: true,
      message: `${match.code} applied (${match.discountPercent}% off).`,
    };
  }, []);

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode(null);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast('Removed from Wishlist', product.name);
          return prev.filter((id) => id !== product.id);
        }
        showToast('Saved to Wishlist', product.name);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: number) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const moveWishlistToCart = useCallback(
    (product: Product) => {
      addToCart(product, { openDrawer: false });
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
    },
    [addToCart]
  );

  const addCustomEnquiry = useCallback(
    (enquiry: Omit<CustomEnquiry, 'id' | 'createdAt' | 'status'>): CustomEnquiry => {
      const record: CustomEnquiry = {
        ...enquiry,
        id: `CE-${Math.floor(1050 + Math.random() * 8900)}`,
        createdAt: new Date().toISOString(),
        status: 'New',
      };
      setCustomEnquiries((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const updateCustomEnquiryStatus = useCallback((id: string, status: CustomEnquiry['status']) => {
    setCustomEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  }, []);

  const addBulkEnquiry = useCallback(
    (enquiry: Omit<BulkEnquiry, 'id' | 'createdAt' | 'status'>): BulkEnquiry => {
      const record: BulkEnquiry = {
        ...enquiry,
        id: `BE-${Math.floor(2050 + Math.random() * 7900)}`,
        createdAt: new Date().toISOString(),
        status: 'New',
      };
      setBulkEnquiries((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const updateBulkEnquiryStatus = useCallback((id: string, status: BulkEnquiry['status']) => {
    setBulkEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  }, []);

  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => [product, ...prev]);
      showToast('Demo Product Added', product.name);
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      showToast('Demo Product Updated', product.name);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (id: number) => {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast('Demo Product Removed');
    },
    [showToast]
  );

  const updateSportCategory = useCallback(
    (sport: SportCategory) => {
      setSports((prev) => prev.map((s) => (s.id === sport.id ? sport : s)));
      showToast('Sport Category Updated', sport.name);
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setProducts(INITIAL_PRODUCTS_DATA);
    setSports(SPORTS_DATA);
    setCustomEnquiries(SEEDED_CUSTOM_ENQUIRIES);
    setBulkEnquiries(SEEDED_BULK_ENQUIRIES);
    showToast('Demo Catalog Reset', 'Restored default static data.');
  }, [showToast]);

  const cartItemCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedCouponCode) return 0;
    const coupon = BRAND_CONFIG.demoCoupons.find((c) => c.code === appliedCouponCode);
    if (!coupon) return 0;
    return Number(((cartSubtotal * coupon.discountPercent) / 100).toFixed(2));
  }, [appliedCouponCode, cartSubtotal]);

  const cartTotal = useMemo(
    () => Math.max(0, Number((cartSubtotal - discountAmount).toFixed(2))),
    [cartSubtotal, discountAmount]
  );

  const placeOrder = useCallback(
    (params: {
      address: ShippingAddress;
      transactionMode: TransactionMode;
      transactionDetail?: string;
    }): OrderRecord => {
      const now = new Date();
      const deliveryDate = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
      const estimatedDelivery = deliveryDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      const shippingFee = cartSubtotal >= BRAND_CONFIG.freeShippingThreshold ? 0 : 149;
      const grandTotal = Math.max(0, Number((cartTotal + shippingFee).toFixed(2)));
      const record: OrderRecord = {
        id: `SH-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: now.toISOString(),
        estimatedDelivery,
        status: 'Order Confirmed',
        items: cart.map((item) => ({ ...item })),
        address: params.address,
        transactionMode: params.transactionMode,
        transactionDetail: params.transactionDetail,
        couponCode: appliedCouponCode,
        subtotal: cartSubtotal,
        shippingFee,
        discountAmount,
        total: grandTotal,
      };
      setOrders((prev) => [record, ...prev]);
      clearCart();
      showToast('Order Confirmed', `Order ${record.id} placed successfully`);
      return record;
    },
    [appliedCouponCode, cart, cartSubtotal, cartTotal, clearCart, showToast]
  );

  const getOrderById = useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders]
  );

  const latestOrder = orders[0] ?? null;

  const value: StoreContextValue = {
    products,
    sports,
    cart,
    wishlistIds,
    appliedCouponCode,
    isCartDrawerOpen,
    quickViewProduct,
    customEnquiries,
    bulkEnquiries,
    orders,
    latestOrder,
    toasts,
    cartItemCount,
    cartSubtotal,
    discountAmount,
    cartTotal,
    openCartDrawer,
    closeCartDrawer,
    openQuickView,
    closeQuickView,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    updateCartItemVariant,
    clearCart,
    placeOrder,
    getOrderById,
    applyCoupon,
    removeCoupon,
    toggleWishlist,
    isInWishlist,
    moveWishlistToCart,
    addCustomEnquiry,
    updateCustomEnquiryStatus,
    addBulkEnquiry,
    updateBulkEnquiryStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    updateSportCategory,
    resetDemoData,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
