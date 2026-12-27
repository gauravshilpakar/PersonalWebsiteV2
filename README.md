# Gaurav Shilpakar's website

A single static page with five sections: About, Experience, Projects, Photos (tap a photo to enlarge it) and Contact. The menu also links to the resume PDF.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Font Awesome icons. Page views are counted with Vercel Analytics.

## Running it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # development server at http://localhost:3000
npm run lint
npm run build    # production build
npm start        # serve the production build
```

## Editing content

| Content | Where |
| --- | --- |
| Jobs | `public/assets/data/experiences.json` |
| Projects | `public/assets/data/works.json` |
| Social links | `public/assets/data/socialLinks.json` |
| Photos | the list in `src/components/Beyond.tsx`, files in `public/assets/img/` |
| About text and education | `src/components/About.tsx` |
| Email address | `src/components/Contact.tsx` |
| Resume | `public/assets/resume.pdf` |
| Page title and description | `src/app/layout.tsx` |

The JSON files are read at build time, so changes to them need a new build and deploy.

- Jobs are shown in reverse file order: add the newest one at the end.
- Projects are sorted by `date` (a year), newest first. `link` is an optional link and `linkLabel` is its text, such as "Video" or "Live site". `github` is an optional repository link. Leave a link empty to hide it.
- A new social network also needs its icon added to `iconMap` in `src/components/Contact.tsx`.

## Deploying

Any host that runs Next.js works, including Vercel. Elsewhere, run `npm run build` and then `npm start`. The server resizes the images, so a plain static file host is not enough.

## Contact

- Email: gaurav.shilpakar@gmail.com
- LinkedIn: https://www.linkedin.com/in/gaurav-shilpakar/
- GitHub: https://github.com/gauravshilpakar
