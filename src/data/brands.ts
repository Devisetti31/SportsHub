export interface BrandPartner {
  id: string;
  name: string;
  specialty: string;
}

export const BRANDS_DATA: BrandPartner[] = [
  { id: 'sh-pro', name: 'SPORTS HUB Pro', specialty: 'Official Match Apparel & Custom Kits' },
  { id: 'stridex', name: 'StrideX Athletics', specialty: 'Running & Court Footwear' },
  { id: 'crest-willow', name: 'CrestWillow', specialty: 'Handcrafted Cricket Willow & Protection' },
  { id: 'apex-court', name: 'ApexCourt', specialty: 'Racket & Indoor Court Equipment' },
  { id: 'ironform', name: 'IronForm', specialty: 'Strength, Weightlifting & Combat Gear' },
  { id: 'hydroline', name: 'HydroLine', specialty: 'Swim, Cycling & Endurance Gear' },
];
