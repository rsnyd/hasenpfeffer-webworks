# hasenpfeffer webworks

The company website: services, portfolio, case studies, references and contact. It is a static site built with [Astro](https://astro.build), so it costs little to host, has no database to patch, and every project or reference is one small text file.

## Run it

Needs Node 22.23 or newer.

```bash
npm install
npm run dev           # work on the site, drafts included
npm run build:drafts  # dist-drafts/index.html opens straight from disk
npm run build         # the public site, in dist/
npm run launch-check  # what is still missing before it goes public
```

## Put it online

`.github/workflows/deploy.yml` builds the site and puts it on GitHub Pages each time `main` changes, once Pages is turned on in the repo's settings (**Settings > Pages > Source: GitHub Actions**). The address is https://rsnyd.github.io/hasenpfeffer-webworks/. For your own domain, change `url` and `base` in `src/site.config.ts`.

## Change things

| To change | Edit |
| --- | --- |
| Company name, email, links, web address | `src/site.config.ts` |
| Portfolio projects | one file each in `src/content/projects/` |
| Case studies | one file each in `src/content/case-studies/` |
| References | one file each in `src/content/references/` |
| Services and process | `src/services.ts` |
| About text | `src/pages/about.astro` |
| Colors and type | top of `src/styles/site.css` |
| The barn star | `art/draw.mjs`, then `npm run art` |

Each content folder has a `_template.md` or an existing file to copy. Files that start with an underscore are ignored.

## What stays off the site

- A case study with `show: false` is left out of `npm run build`. Its text can still be read in this repo.
- A reference shows only with `agreed: true`. With none, the References page and its menu link disappear.
- A project's `todo` note never appears on the site.

## Projects

`status` is `planned`, `in progress` or `built`, and shows on every project. Move it along as the work does, and add `repo`, `demo` or `case_study` when there is something to link.
