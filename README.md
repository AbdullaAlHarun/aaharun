# Abdulla Al Harun, portfolio

My portfolio site. Built with Next.js, React and TypeScript, hosted on Netlify.

## Run it on your computer

You need Node.js 22.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The page updates when you save a file.

## Where things are

| I want to change | File |
| --- | --- |
| Email, LinkedIn, GitHub links | `data/site.ts` |
| Client projects | `data/projects.ts` |
| Jobs, education, award, languages | `data/experience.ts` |
| Skills and the Digital Business steps | `data/skills.ts` |
| AI card and course progress | `data/ai.ts` |
| Colours, sizes, spacing | `app/globals.css` |
| Logos | add the file to `public/logos/` and use it in `data/experience.ts` or `data/projects.ts` |
| CV | replace `public/Abdulla-Al-Harun-CV.pdf`, keep the same name |

Each section of the page is one file in `components/`.

## Check before publishing

```bash
npm run lint
npm run typecheck
npm run build
```

The build creates plain files in `out/`. Netlify does this by itself (see `netlify.toml`).

## Contact form

Messages go through Netlify Forms, so the form only works on the published site.

1. In Netlify, open **Forms** and choose **Enable form detection**. Then publish the site again.
2. Open **Forms > Submission notifications** and add your email address.

The field names in `public/__forms.html` and `components/Contact.tsx` must be the same.

## Credits

Font: Schibsted Grotesk (SIL Open Font License). LinkedIn, GitHub and email icons: Bootstrap Icons (MIT). Company and school logos belong to their owners.
