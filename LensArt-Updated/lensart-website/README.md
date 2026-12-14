# LensArt — Beyond The Frame

A cinematic, dark, glassmorphism-led, multi-page website concept for LensArt, Khulna.

## Included
- React + Vite multi-page site (Home, Portfolio, Films, About, Services, Contact, 404)
- Animated ambient gradient background, glass UI, motion transitions and responsive layouts
- Portfolio category filters and fullscreen lightbox
- Film showcase concept
- Booking inquiry form that opens WhatsApp with a pre-filled message
- Editable content centralized in `src/data/content.js`
- Render static-site configuration and SPA redirects

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Render
Create a **Static Site** and use:
- Build command: `npm install && npm run build`
- Publish directory: `dist`

The included `render.yaml` and `public/_redirects` configure client-side route fallback.

## Important before presenting as an official LensArt site
This is a concept demo, not an authorized official site. The photography images are temporary remote visual placeholders and must be replaced with LensArt-approved portfolio images. Film cards are presentation placeholders until approved film/video URLs are supplied. Confirm current contact details, office address, team names, social links and booking number with LensArt before launch. The contact form opens WhatsApp and does not store submissions.

## Main edit points
- Images and project gallery: `src/data/content.js`
- Contact number and social links: `src/components/Layout.jsx` and `src/pages/Contact.jsx`
- Page content: `src/pages/`
- Theme, gradients, glass UI and responsive motion: `src/styles.css`

## Credit
Website concept & development: **Bijoy Mondal**


## Revision notes
- Animated layered gradient ambience and pointer-follow glow.
- Stronger blurred glass treatment for navigation, mobile menu, and floating controls.
- Interactive Story Moodboard feature on the homepage.
- Sample pricing cards on Services page. Prices are illustrative placeholders and must be approved/replaced by LensArt before public launch.
