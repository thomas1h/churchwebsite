# NLF Nerul Church

A responsive React + Vite church website with nine visitor pages, editable placeholder content, an optional Supabase integration, and a secured administrator sign-in. GSAP and ScrollTrigger animate hero and section reveals; Lenis synchronizes smooth scrolling on public pages, while Framer Motion handles UI transitions. Reduced-motion preferences disable these effects.

## Run locally

```bash
npm install
npm run dev
```

Use Node.js 20.19+ or 22.12+. Build for deployment with `npm run build`.

## Church details to replace before publishing

Update the clearly marked placeholders in `src/data.js`, `src/App.jsx`, `src/components/Site.jsx`, and `index.html`:

- Confirmed Sunday and weekday gathering schedule.
- Church street address, contact email, phone, and map pin.
- Approved church story, vision, mission, and statement of beliefs.
- Real upcoming event dates, sermon titles, speakers, Scripture references, and YouTube IDs.
- Social media URLs and church-owned photography (with permission).

The included sample event and sermon cards are explicitly placeholders; they should be replaced before launch. The gallery photos are illustrative remote Unsplash images, not photos of NLF Nerul Church.

## Supabase setup (optional)

1. Create a Supabase project and copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the project’s public API settings. Never use a service-role key in the frontend.
3. Run `supabase/schema.sql` in the Supabase SQL editor.
4. Create administrator accounts in Supabase Auth. Assign `app_metadata.role = "admin"` only using a trusted Supabase admin interface or server-side process.
5. The supplied SQL creates the public `church-gallery` Storage bucket and policies for public reads and admin-only uploads/updates/deletes.
6. Add a public deployment URL to Supabase Auth’s allowed redirect URLs.

When configured, event, sermon, ministry, schedule, and gallery pages can read public rows; visitor contact and prayer forms submit to their respective tables. The `/admin` route supports password sign-in; event and sermon CRUD, ministry and service schedule management, gallery uploads, and private contact/prayer request viewing. RLS restricts private submissions and writes to admins. Restrict public form inserts further with rate limiting or a trusted server-side function before production to mitigate abuse.

Without Supabase configuration, forms show a clear unavailable message rather than pretending a submission was delivered. The site does not store visitor information in the browser.

## Deployment

Deploy the Vite app to a static host such as Netlify or Vercel. Set the Supabase environment variables in the host’s project settings, configure SPA fallback/rewrite to `index.html`, and test the public forms and admin login against the deployed URL.

### GitHub Pages

The GitHub Actions workflow deploys the site to [https://thomas1h.github.io/NLF-WEBSITE/](https://thomas1h.github.io/NLF-WEBSITE/) on pushes to `main`. In the repository’s **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The workflow adds a `404.html` fallback so direct links to client-side routes continue to load.

Supabase is optional. To enable it on GitHub Pages, add `VITE_SUPABASE_URL` as a repository Actions variable and `VITE_SUPABASE_ANON_KEY` as an Actions secret. Never add a Supabase service-role key to the site or workflow.
