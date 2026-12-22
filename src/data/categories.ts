import { CategoryTile } from '@/src/types/store';

export const MAIN_CATEGORIES: CategoryTile[] = [
  {
    id: 'Clothing',
    name: 'Clothing',
    slug: 'clothing',
    description: 'Match jerseys, shorts, tracksuits, compression layers, and training tops.',
    itemCountLabel: 'Apparel',
    visualType: 'jersey',
  },
  {
    id: 'Footwear',
    name: 'Footwear',
    slug: 'footwear',
    description: 'Firm-ground cleats, court shoes, marathon trainers, and mat footwear.',
    itemCountLabel: 'Footwear',
    visualType: 'running-shoes',
  },
  {
    id: 'Equipment',
    name: 'Equipment',
    slug: 'equipment',
    description: 'Match balls, willow bats, carbon rackets, free weights, and sticks.',
    itemCountLabel: 'Hardware',
    visualType: 'cricket-bat',
  },
  {
    id: 'Protective Gear',
    name: 'Protective Gear',
    slug: 'protective-gear',
    description: 'Helmets, batting pads, shin guards, boxing gloves, and joint sleeves.',
    itemCountLabel: 'Protection',
    visualType: 'cricket-helmet',
  },
  {
    id: 'Accessories',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Kit bags, hydration bottles, grips, caps, compression socks, and timers.',
    itemCountLabel: 'Accessories',
    visualType: 'duffel-bag',
  },
  {
    id: 'Team Kits',
    name: 'Customized Teamwear',
    slug: 'team-kits',
    description: 'Sublimated club jerseys, school uniforms, and corporate athletic kits.',
    itemCountLabel: 'Custom Kits',
    visualType: 'tracksuit',
  },
];
