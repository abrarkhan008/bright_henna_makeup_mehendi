# Bright Henna — Easy Media Replacement Guide

Your website is built so you can drop in your **real Instagram photos & videos** anytime with zero code changes!

## 1. Logo
- Current refined gold logo: `public/images/logo-gold.png`
- Replace this file anytime to update the navbar, hero medallion, preloader, footer & favicon.

## 2. Mehendi Portfolio — 30 Photos
Replace these files in `public/images/mehendi/` with your real photos:
- `1.png` through `30.png` (vertical 3:4 portrait looks best!)

Key categories automatically organized:
- **Bridal** (`1`, `6`, `11`, `16`, `21`, `27`)
- **Feet & Leg** (`2`, `9`, `12`, `17`, `22`)
- **Portrait** (`3`, `7`, `13`, `18`, `23`)
- **Indo-Arabic** (`4`, `14`, `19`, `24`)
- **Engagement** (`5`, `10`, `15`, `25`, `29`)
- **Festive** (`8`, `20`, `26`, `28`, `30`)

## 3. Mehendi Instagram Reels — 4 Vertical Videos (9:16)
Simply drop your vertical Instagram Reel `.mp4` videos into `public/videos/`:
- `1.mp4` — Reel 01 • Bridal Full-Arm Reel
- `2.mp4` — Reel 02 • Feet & Anklet Art Reel
- `3.mp4` — Reel 03 • Portrait Detailing Reel
- `4.mp4` — Reel 04 • Organic Cone Pour Reel

Once dropped in, the website **automatically plays them muted right inside the 9:16 Reel cards**, and clicking any reel opens the **full-screen Instagram Reel player WITH SOUND**, mute/unmute toggle, tap-to-pause, and next/previous arrows!

## 4. Makeup, Hairstyle, Saree Draping & Workshops
Replace in `public/images/makeup/`:
- `bridal-makeup.png`
- `hairstyle.png`
- `saree-draping.png`
- `workshop.png`

## 5. Organic Henna Cones Shop
Replace in `public/images/cones/`:
- `collection.png`
- `bridal-kit.png`
- `aftercare.png`
- `ingredients.png`

## 6. Prices, Phone, UPI ID & Instagram
Edit **one file** to update prices, phone number, UPI ID, or product packs:
- `src/data/brand.ts` — Phone (`9353949737`), WhatsApp, Instagram link, UPI ID, free shipping threshold
- `src/data/catalog.ts` — All products, pack prices, service packages, photo titles & reviews

## 7. Deploy to Vercel
Push this folder to GitHub and import into [Vercel](https://vercel.com), or run:
```bash
npm install
npm run build
```
`vercel.json` is already included for smooth routing & fast media caching!
