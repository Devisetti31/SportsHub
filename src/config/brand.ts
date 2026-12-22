export const BRAND_CONFIG = {
  name: 'SPORTS HUB',
  tagline: 'Performance Sportswear, Team Uniforms & Equipment',
  established: 'Static Demo Storefront',
  whatsappNumber: '919876543210', // Replace with your business WhatsApp number (country code + digits, no +)
  whatsappDisplay: '+91 98765 43210',
  email: 'enquiries@sportshub-demo.example',
  phone: '+91 98765 43210',
  addressLine1: 'Madhapur, Hyderabad',
  addressLine2: 'Telangana - 500081',
  mapsQuery: 'Madhapur, Hyderabad, Telangana 500081',
  businessHours: [
    { day: 'Monday - Friday', hours: '09:00 AM - 08:00 PM' },
    { day: 'Saturday', hours: '09:00 AM - 07:00 PM' },
    { day: 'Sunday', hours: '10:00 AM - 05:00 PM' },
  ],
  currencySymbol: '₹',
  currencyCode: 'INR',
  freeShippingThreshold: 2999,
  demoCoupons: [
    { code: 'TEAM15', discountPercent: 15, description: '15% off teamwear & equipment' },
    { code: 'PLAY10', discountPercent: 10, description: '10% off storewide' },
  ],
  localStorageNotice:
    'Static Demo Notice: Cart, wishlist, enquiry drafts, and admin edits are saved locally in this browser only.',
  generatedMedia: {
    heroCampaign: '/src/assets/images/hero_athletic_campaign_1797833687194.webp',
    customStudio: '/src/assets/images/custom_jersey_studio_1797833687241.webp',
    cricketGear: '/src/assets/images/cricket_pro_gear_1797833686966.webp',
    footballGear: '/src/assets/images/football_match_gear_1797833685635.webp',
    basketballGear: '/src/assets/images/basketball_court_gear_1797833684823.webp',
    fitnessGear: '/src/assets/images/fitness_training_gear_1797833683392.webp',
    badmintonGear: '/src/assets/images/badminton_court_banner_1797836162287.webp',
    tennisGear: '/src/assets/images/tennis_court_banner_1797836168041.webp',
    volleyballGear: '/src/assets/images/volleyball_match_banner_1797836166581.webp',
    boxingGear: '/src/assets/images/boxing_ring_banner_1797836159861.webp',
    swimmingGear: '/src/assets/images/swimming_pool_banner_1797836160021.webp',
    cyclingGear: '/src/assets/images/cycling_road_banner_1797836166929.webp',
    productCricketBat: '/src/assets/images/product_cricket_bat_studio_1797837289341.webp',
    productMatchFootball: '/src/assets/images/product_match_football_studio_1797837286161.webp',
    productRunningShoes: '/src/assets/images/product_running_shoes_studio_1797837290119.webp',
    collectionMens: '/src/assets/images/collection_mens_sportswear_1797837290719.webp',
    collectionWomens: '/src/assets/images/collection_womens_sportswear_1797837290719.webp',
    collectionKids: '/src/assets/images/collection_kids_sportswear_1797837291685.webp',
    studioJerseyApparel: '/src/assets/images/studio_jersey_apparel_1797838121491.webp',
    studioCleatsFootwear: '/src/assets/images/studio_cleats_footwear_1797838125024.webp',
    studioBasketballBall: '/src/assets/images/studio_basketball_ball_1797838123569.webp',
    studioRacketEquipment: '/src/assets/images/studio_racket_equipment_1797838122090.webp',
    studioProtectiveGear: '/src/assets/images/studio_protective_gear_1797838124252.webp',
    studioGymWeights: '/src/assets/images/studio_gym_weights_accessories_1797838125048.webp',
    studioCricketHelmet: '/src/assets/images/studio_cricket_helmet_1797838643101.webp',
    studioVolleyballBall: '/src/assets/images/studio_volleyball_ball_1797838644406.webp',
    studioTennisRacket: '/src/assets/images/studio_tennis_racket_1797838643460.webp',
    studioBoxingGloves: '/src/assets/images/studio_boxing_gloves_1797838642737.webp',
    studioCricketBall: '/src/assets/images/studio_cricket_ball_1797838643574.webp',
    studioGymKettlebell: '/src/assets/images/studio_gym_kettlebell_1797838643585.webp',
  },
};

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = BRAND_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return query ? `mailto:${BRAND_CONFIG.email}?${query}` : `mailto:${BRAND_CONFIG.email}`;
}

export function buildTelUrl(phone: string = BRAND_CONFIG.phone): string {
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  return `tel:${cleanPhone}`;
}

export function buildMapsUrl(query: string = BRAND_CONFIG.mapsQuery): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
