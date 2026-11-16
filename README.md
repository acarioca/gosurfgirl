# Go Surf Girl

Website for Go Surf Girl — specialist surf coaching for girls of all ages. React + Vite.

```sh
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run lint
```

## Structure

- `src/App.jsx` — layout and hash-based page switching (`#coaching`, `#trips`, …)
- `src/hooks/useHashRoute.js` — maps a URL hash to a page, or to a section on a page (`#calendar` → Trips)
- `src/pages/` — one component per page
- `src/components/` — header, footer, logo, contact form, shared blocks
- `src/data/` — site links/contacts and the trip calendar
- `src/styles.css` — design tokens (colours, fonts) and all styles
- `public/images/` — photos and illustrations

## Before launch (TODO)

- WhatsApp number and email in `src/data/site.js`
- Real testimonials in `src/pages/Home.jsx`
- Connect the contact form to a backend in `src/components/ContactForm.jsx`
- Prices, and remove the "Website draft" banner in `src/App.jsx`
