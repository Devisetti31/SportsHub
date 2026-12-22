export interface NavLinkItem {
  label: string;
  to: string;
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'Sports', to: '/sports' },
  { label: 'Men', to: '/men' },
  { label: 'Women', to: '/women' },
  { label: 'Kids', to: '/kids' },
  { label: 'Custom Jerseys', to: '/custom-sportswear' },
  { label: 'Equipment', to: '/products?category=Equipment' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const SECONDARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Bulk & Team Orders', to: '/team-orders' },
  { label: 'FAQ & Policies', to: '/faq' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'Admin Demo', to: '/admin' },
];
