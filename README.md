# raeperd.github.io

Source of [raeperd.github.io](https://raeperd.github.io/), a personal site built with [Astro](https://astro.build/) and Tailwind CSS.
Based on the [Astro Nano](https://github.com/markhorn-dev/astro-nano) theme (MIT).

## Content

Content is Markdown under `src/content`. The frontmatter fields are defined in `src/content.config.ts`.

- `blog/`: posts, one page each
- `projects/`: projects, one page each
- `work/`: work experience, all shown on `/work`

## Commands

| Command            | Action                                     |
| :----------------- | :----------------------------------------- |
| `pnpm install`     | Install dependencies                       |
| `pnpm run dev`     | Start the dev server at `localhost:4321`   |
| `pnpm run build`   | Type-check and build the site to `./dist/` |
| `pnpm run preview` | Preview the build locally                  |
| `pnpm run lint`    | Run ESLint                                 |

A push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yaml`.
