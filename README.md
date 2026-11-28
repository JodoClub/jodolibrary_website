# Jodo Library Website (`www.jodolibrary.in`)

Marketing website, onboarding enquiry portal, legal pages, and Super Admin dashboard shell for **Jodo Library** built with **Next.js (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Routes
- `/` — Main landing page (hero live Owner/Student preview, features showcase, comparison table, interactive ROI calculator, city hubs, and real Google Sheet enquiry form)
- `/privacy-policy` — Privacy Policy aligned with the mobile app
- `/terms` — Terms & Conditions aligned with the mobile app
- `/admin` — Super Admin dashboard shell (`www.jodolibrary.in/admin`) typed and ready for backend `/super-admin/overview` API integration
- `POST /api/enquiry` — Server route forwarding validated enquiries to the Jodo Library Google Apps Script webhook

## Brand Tokens (Synced with Flutter App)
- Primary Blue: `#0F4DD2` (`#0A3EB2` dark, `#EEF3FF` tint)
- Secondary Teal/Mint: `#26B891` (`#1E9C7A` dark, `#ECF9F5` tint)
- Dark Card Surface: `#090D16`
- Surface Background: `#F8FAFC`

## Local Development & Build
```bash
npm install
npm run dev       # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```
