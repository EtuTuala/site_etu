# ETU TUALA Website

Landing page for ETU TUALA built with Next.js 14 and React 18.

## Local development

```bash
cd site_Etu
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Deployment

### Cloudflare Pages

This project is configured for static export to deploy on Cloudflare Pages.

1. Push code to GitHub repository: `https://github.com/EtuTuala/site_etu`
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. Navigate to "Pages" → "Create a project"
4. Connect your GitHub account and select `EtuTuala/site_etu` repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Root directory**: `/`
6. Deploy!

### Vercel (alternative)

For Vercel deployment, remove the static export config from `next.config.js` and deploy normally.

## Notes

- Static export is enabled for Cloudflare Pages compatibility
- Images are unoptimized for static hosting
- Add any environment variables in `.env.local` if needed
