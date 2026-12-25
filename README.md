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
| Colours, sizes, spacing | `app/globals.css` |
| CV | replace `public/Abdulla-Al-Harun-CV.pdf`, keep the same name |

Each section of the page is one file in `components/`.

## Check before publishing

```bash
npm run lint
npm run typecheck
npm run build
```

The build creates plain files in `out/`. Netlify does this by itself (see `netlify.toml`).

## Credits

Font: Schibsted Grotesk (SIL Open Font License). LinkedIn, GitHub and email icons: Bootstrap Icons (MIT).
