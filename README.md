# Varunesh S

A static Next.js App Router portfolio with a featured work section and a nine-project archive. Uses React, strict TypeScript, Tailwind CSS, Source Sans 3 and Fira Mono via next/font, Lucide interface icons and React Icons for brand marks. Adapted from the [V4 design](https://v4.brittanychiang.com/) by [Brittany Chiang](https://brittanychiang.com/).

## Local development

Use Node 22.19 or newer and npm. Run `npm ci` and `npm run dev`, then visit http://localhost:3000 and /archive. The initial build needs network access to download the fonts.

Run `npm run lint`, `npm run typecheck` and `npm run build` before release. Use `npm start` to preview the production build.

## Content

- Edit contact details in data/profile.ts. The introduction is in app/page.tsx. Keep public/images/varun.jpg as the portrait.
- Update data/skills.ts for skills.
- Add a Project in data/projects.ts with a unique id, displayOrder and at least one named repository link. Set featured on the three homepage entries. The title opens liveUrl when available and otherwise opens the first repository.
- Put sanitized 16:9 WebP screenshots in public/images/projects and set image and imageAlt. Only featured projects display screenshots. See REFERENCE.md and V4-LICENSE.txt for the port and attribution.
- Replace public/resume.pdf with the approved PDF and export its page at 3? resolution to public/images/resume.png for the preview. Rebuild after file changes.

## Vercel

After approval, import the portfolio repository into Vercel with the Next.js preset and project root as the working directory. Keep prerequisites and .review out of the deployment. Set SITE_URL to the final HTTPS origin without a trailing slash or use the automatic VERCEL_PROJECT_PRODUCTION_URL. Rebuild after changing domains and verify canonical tags, /opengraph-image, /robots.txt and /sitemap.xml. Without an origin, canonical links are omitted, sitemap entries are empty and local social metadata uses localhost.

Review the public résumé and contact details before publishing.
