# SPORTS HUB — Sportswear & Athletic Equipment Storefront

A static frontend React + Vite + Tailwind CSS e-commerce application for athletic apparel, footwear, customized team uniforms, and sports equipment across 28 sports.

## Key Features

- **28 Dedicated Sports Categories**: Football/Soccer, Cricket, Basketball, Badminton, Tennis, Volleyball, Running & Athletics, Gym & Fitness, Boxing, Martial Arts, Hockey, Table Tennis, Swimming, Rugby, Golf, Cycling, Kabaddi, Kho-Kho, Baseball, Softball, Handball, Squash, Wrestling, Weightlifting, Archery, Skating, Yoga, and Other Sports.
- **180+ Sport-Specific Products**: Distinct product records with unique studio visuals, sizes, colorways, SKUs, technical specifications, ratings, and availability.
- **Men, Women & Kids Collections**: Dedicated storefront sections with audience-appropriate sizing and categories.
- **Custom Sportswear & Interactive Jersey Designer**: Live front-and-back SVG/React jersey preview supporting base/accent colors, collar/sleeve styles, team name, player name, jersey number, logo upload preview, multi-player size rosters, and formatted WhatsApp/Email quotation requests.
- **Shopping Bag & Wishlist**: Full client-side bag management (variant switching, quantity steppers, demo coupons `TEAM15` and `PLAY10`) and wishlist persisted in browser `localStorage`.
- **Bulk & Team Order Enquiries**: Dedicated quotation request workflow for schools, colleges, clubs, and corporate teams with WhatsApp/Email dispatch.
- **Local Admin Demonstration Dashboard**: Frontend-only demo console (`/admin`) persisted in `localStorage` for managing products, sports, and demo enquiries.

## Static Frontend Notice

This project runs entirely in the browser with no backend server or database. Cart items, wishlist entries, enquiries, and admin demo modifications are stored locally in `localStorage`.

## Configuration

Update brand name, placeholder WhatsApp number, email, address, and Google Maps query inside `src/config/brand.ts`.

## Installation & Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
