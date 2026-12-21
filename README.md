# shanelockhoof.com

My portfolio and blog, built with [Astro](https://astro.build) and hosted on GitHub Pages.

```bash
npm ci
npm run dev       # http://localhost:4321, drafts included
npm run build     # type-checks, then writes dist/
```

Needs the Node version in `.node-version`.

- **A project:** `src/content/projects/*.md`. Set `demo:` to add a demo link.
- **A post:** see below.
- **Name, email, links:** `src/site.ts`.

Every push to `main` deploys through `.github/workflows/deploy.yml`.

## Writing a post

Copy `src/content/blog/_template.md` to a new name in the same folder (names starting with `_` are
never shown). The file name becomes the address: `my-first-post.md` is
published at `/blog/my-first-post/`. It must start with:

```yaml
---
title: My first post
description: One sentence, shown in the list of posts and in link previews.
date: 2026-12-11
---
```

- Add `draft: true` to keep it off the live site. Drafts show in `npm run dev`. The file is still
  readable in the public repo.
- Put images beside the post and link them by name: `![What it shows](./photo.jpg)`.
- No local setup is needed: on GitHub, open `src/content/blog`, choose **Add file**, and commit to
  `main`.
- If the block at the top is wrong, the deploy fails and the live site stays as it was.
